
import React, { createContext, useContext, useState, useCallback, useEffect } from "react";
import { InspectionData, PartData, TaskItem, CompletedReport, INSPECTION_STEPS } from "@/lib/inspection-data";

interface InspectionContextType {
  activeTask: TaskItem | null;
  inspectionData: InspectionData;
  currentStep: number;
  timeRemaining: number;
  isRunning: boolean;
  reports: CompletedReport[];
  startInspection: (task: TaskItem) => void;
  updatePart: (partId: string, data: Partial<PartData>) => void;
  nextStep: () => void;
  prevStep: () => void;
  submitInspection: (isDraft?: boolean) => void;
  cancelInspection: () => void;
  isStepComplete: (stepIndex: number) => boolean;
}

const InspectionContext = createContext<InspectionContextType | null>(null);

export const useInspection = () => {
  const ctx = useContext(InspectionContext);
  if (!ctx) throw new Error("useInspection must be used within InspectionProvider");
  return ctx;
};

const TIMER_DURATION = 30 * 60; // 30 minutes

export const InspectionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeTask, setActiveTask] = useState<TaskItem | null>(null);
  const [inspectionData, setInspectionData] = useState<InspectionData>({});
  const [currentStep, setCurrentStep] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(TIMER_DURATION);
  const [isRunning, setIsRunning] = useState(false);
  
  const [reports, setReports] = useState<CompletedReport[]>(() => {
    try {
      const saved = localStorage.getItem("inspection_reports");
      return saved ? JSON.parse(saved) : [];
    } catch (e) { return []; }
  });

  // Task ki sahi ID nikalne ke liye helper
  const getTaskId = (task: TaskItem | null) => task?._id || task?.id;

  // Reports save karein (bina images ke taaki storage na bhare)
  useEffect(() => {
    try {
      // Reports se bhari bharkam images hata kar save karte hain safety ke liye
      const sanitizedReports = reports.map(report => ({
        ...report,
        data: Object.keys(report.data).reduce((acc: any, key) => {
          const { image, ...rest } = report.data[key];
          acc[key] = rest;
          return acc;
        }, {})
      }));
      localStorage.setItem("inspection_reports", JSON.stringify(sanitizedReports));
    } catch (e) {
      console.error("Failed to save reports to localStorage:", e);
    }
  }, [reports]);

  // Save current progress to localStorage (excluding images)
  useEffect(() => {
    const taskId = getTaskId(activeTask);
    if (taskId) {
      try {
        // Sirf status aur text save karein, Base64 images ko storage mein NA daalein
        const dataToSave: any = {};
        Object.keys(inspectionData).forEach(key => {
          const { image, ...rest } = inspectionData[key];
          dataToSave[key] = rest;
        });

        localStorage.setItem(`inspection_${taskId}`, JSON.stringify({ 
          data: dataToSave, 
          step: currentStep, 
          time: timeRemaining 
        }));
      } catch (error) {
        console.warn("Storage quota exceeded, progress saved in memory only.");
      }
    }
  }, [inspectionData, currentStep, timeRemaining, activeTask]);

  // Timer logic
  useEffect(() => {
    if (!isRunning) return;
    const interval = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          submitInspection(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [isRunning]);

  const startInspection = useCallback((task: TaskItem) => {
    const taskId = task._id || task.id;
    const saved = localStorage.getItem(`inspection_${taskId}`);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setInspectionData(parsed.data || {});
        setCurrentStep(parsed.step || 0);
        setTimeRemaining(parsed.time || TIMER_DURATION);
      } catch (e) {
        setInspectionData({});
      }
    } else {
      setInspectionData({});
      setCurrentStep(0);
      setTimeRemaining(TIMER_DURATION);
    }
    setActiveTask(task);
    setIsRunning(true);
  }, []);

  const updatePart = useCallback((partId: string, data: Partial<PartData>) => {
    setInspectionData((prev) => ({
      ...prev,
      [partId]: { 
        ...(prev[partId] || { status: null, conditions: [], comment: "", image: null }), 
        ...data 
      },
    }));
  }, []);

// InspectionContext.tsx ke andar is function ko aise update karein:
const isStepComplete = useCallback((stepIndex: number): boolean => {
  const step = INSPECTION_STEPS[stepIndex];
  if (!step) return false;
  return step.fields.every((field) => {
    const part = inspectionData[field.id];
    if (!part) return false;
    
    // Sirf status check karein (OK ya Not OK hona chahiye)
    if (field.type === "status" && part.status === null) return false;
    
    // IMAGE VALIDATION HATA DI HAI (Ab photo optional hai)
    // if (field.requiresImage && !part.image) return false; 
    
    return true;
  });
}, [inspectionData]);

  const nextStep = useCallback(() => {
    if (currentStep < INSPECTION_STEPS.length - 1) setCurrentStep((s) => s + 1);
  }, [currentStep]);

  const prevStep = useCallback(() => {
    if (currentStep > 0) setCurrentStep((s) => s - 1);
  }, [currentStep]);

  const submitInspection = useCallback((isDraft = false) => {
    const taskId = getTaskId(activeTask);
    if (!activeTask || !taskId) return;

    const report: CompletedReport = {
      id: `RPT-${Date.now()}`,
      task: activeTask,
      data: { ...inspectionData },
      completedAt: new Date().toISOString(),
      isDraft,
    };

    setReports((prev) => [...prev, report]);
    localStorage.removeItem(`inspection_${taskId}`);
    
    // Reset state
    setActiveTask(null);
    setIsRunning(false);
    setInspectionData({});
    setCurrentStep(0);
    alert(isDraft ? "Draft Saved!" : "Report Submitted Successfully!");
  }, [activeTask, inspectionData]);

  const cancelInspection = useCallback(() => {
    const taskId = getTaskId(activeTask);
    if (taskId) localStorage.removeItem(`inspection_${taskId}`);
    setActiveTask(null);
    setIsRunning(false);
    setInspectionData({});
    setCurrentStep(0);
  }, [activeTask]);

  return (
    <InspectionContext.Provider value={{
      activeTask, inspectionData, currentStep, timeRemaining, isRunning, reports,
      startInspection, updatePart, nextStep, prevStep, submitInspection, cancelInspection, isStepComplete,
    }}>
      {children}
    </InspectionContext.Provider>
  );
};