
 
import React, { useRef, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Loader2,
  FileText,
  Download,
  Check,
  X,
  CheckCircle2,
} from "lucide-react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import { CarListing } from "../../listing-verification/ListingVerification";
import { INSPECTION_STEPS } from "@/lib/inspection-data";
 
const ID_MAP: Record<string, string> = {
  "light_head_lhs": "lhs_headlight",
  "light_head_rhs": "rhs_headlight",
  "light_fog_lhs": "lhs_fog_light",
  "light_fog_rhs": "rhs_fog_light",
  "light_tail_lhs": "lhs_taillight",
  "light_tail_rhs": "rhs_taillight",
  "tyre_fl": "lhs_front_tyre",
  "tyre_fr": "rhs_front_tyre",
  "tyre_rl": "lhs_rear_tyre",
  "tyre_rr": "rhs_rear_tyre",
  "tyre_spare": "spare_tyre",
  "engine_core": "engine_condition",
  "power_win_count": "no_of_power_windows",
  "airbag_count": "no_of_airbags",
};
 
// ✅ fetch() se base64 — canvas taint error nahi aayega
const toBase64 = async (originalUrl: string): Promise<string> => {
  if (!originalUrl || originalUrl.startsWith("data:")) return originalUrl || "";
  try {
    const proxyUrl = `http://localhost:3010/api/proxy-image?url=${encodeURIComponent(originalUrl)}`;
    const response = await fetch(proxyUrl);
    if (!response.ok) return "";
    const blob = await response.blob();
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result as string);
      reader.onerror = () => resolve("");
      reader.readAsDataURL(blob);
    });
  } catch {
    return "";
  }
};
 
interface ListingVerificationReportDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  car: CarListing | null;
  reportData: any | null;
  reportLoading: boolean;
  formatPrice: (price?: number) => string;
  onApproveGoLive: (car: CarListing, avgScore: number) => void;
}
 
const ListingVerificationReportDialog: React.FC<ListingVerificationReportDialogProps> = ({
  open,
  onOpenChange,
  reportData,
  reportLoading,
  onApproveGoLive
}) => {
  const reportRef = useRef<HTMLDivElement>(null);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
 
  if (!open) return null;
 
  const getVal = (key: string) => {
    if (!reportData?.inspectionReport?.inspectionData) return "N/A";
    const item = reportData.inspectionReport.inspectionData[key];
    if (!item) return "N/A";
    if (item.textValue !== undefined && item.textValue !== "") return item.textValue;
    if (item.numericValue !== undefined && item.numericValue !== null) return item.numericValue;
    if (item.status) {
      if (key === 'chassisEmbossingStatus') {
        if (item.status === 'ok') return "TRACEABLE";
        if (item.status === 'not_ok') return "NOT TRACEABLE";
      }
      if (item.status === 'ok') return "OK";
      if (item.status === 'not_ok') return "NOT OK";
      return item.status.toUpperCase();
    }
    return "N/A";
  };
 
  const getPartDataSafely = (inspectionData: any, frontendId: string) => {
    if (!inspectionData) return null;
    if (inspectionData[frontendId]) return inspectionData[frontendId];
    const backendId = ID_MAP[frontendId];
    if (backendId && inspectionData[backendId]) return inspectionData[backendId];
    return null;
  };
 
  const getWorkDoneText = (partData: any) => {
    if (!partData || !partData.status) return "-";
    let parts = [];
    if (partData.conditions?.length) {
      parts.push(partData.conditions.map((c: string) => c.replace(/_/g, ' ').toUpperCase()).join(", "));
    }
    if (partData.comment?.trim()) parts.push(partData.comment.trim());
    return parts.length > 0 ? parts.join(" / ") : "-";
  };
 
  const allParts = INSPECTION_STEPS
    .filter((step) => step.id !== "vehicle_details")
    .flatMap((step) =>
      step.fields.map((f) => ({ id: f.id, label: f.label, category: step.subtitle }))
    );
 
  const getAllCapturedPhotos = (inspectionData: any) => {
    if (!inspectionData) return [];
    return allParts
      .map(p => {
        const pData = getPartDataSafely(inspectionData, p.id);
        return pData?.image ? { label: p.label, url: pData.image } : null;
      })
      .filter(photo => photo !== null);
  };
 
  // ✅ PDF GENERATION
  const downloadPdf = async () => {
    if (!reportRef.current) return;
    setIsGeneratingPdf(true);
 
    const input = reportRef.current;
    const allImgs = Array.from(input.querySelectorAll("img"));
    const originalSrcs: string[] = [];
 
    try {
      // STEP 1: Saari images ko fetch() se base64 mein convert karo (taint-free)
      for (let i = 0; i < allImgs.length; i++) {
        const img = allImgs[i];
        originalSrcs[i] = img.src;
        if (img.src && !img.src.startsWith("data:") && img.src.startsWith("http")) {
          const b64 = await toBase64(img.src);
          if (b64) img.src = b64;
        }
      }
 
      await new Promise(resolve => setTimeout(resolve, 400));
 
      const originalWidth = input.style.width;
      input.style.width = "1100px";
 
      const inputWidth = input.offsetWidth;
      const pageHeight = inputWidth * 1.414;
      const breakElements = input.querySelectorAll(".break-avoid");
      const spacers: HTMLElement[] = [];
 
      breakElements.forEach((el) => {
        const element = el as HTMLElement;
        const rect = element.getBoundingClientRect();
        const containerRect = input.getBoundingClientRect();
        const absoluteTop = rect.top - containerRect.top;
        const absoluteBottom = absoluteTop + rect.height;
        const startPage = Math.floor(absoluteTop / pageHeight);
        const endPage = Math.floor(absoluteBottom / pageHeight);
        if (startPage !== endPage) {
          const nextPageStart = (startPage + 1) * pageHeight;
          const paddingNeeded = nextPageStart - absoluteTop + 30;
          const spacer = document.createElement("div");
          spacer.style.height = `${paddingNeeded}px`;
          spacer.style.width = "100%";
          spacer.style.display = "block";
          element.parentNode?.insertBefore(spacer, element);
          spacers.push(spacer);
        }
      });
 
      await new Promise(resolve => setTimeout(resolve, 300));
 
      // STEP 2: html2canvas — images ab base64 hain, koi CORS/taint issue nahi
      const canvas = await html2canvas(input, {
        scale: 2,
        useCORS: false,
        allowTaint: true,
        scrollY: -window.scrollY,
        windowWidth: 1200,
        backgroundColor: "#ffffff",
      });
 
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const imgProps = pdf.getImageProperties(imgData);
      const pdfImgHeight = (imgProps.height * pdfWidth) / imgProps.width;
 
      let heightLeft = pdfImgHeight;
      let position = 0;
 
      pdf.addImage(imgData, "PNG", 0, position, pdfWidth, pdfImgHeight);
      heightLeft -= pdfHeight;
 
      while (heightLeft > 0) {
        position = heightLeft - pdfImgHeight;
        pdf.addPage();
        pdf.addImage(imgData, "PNG", 0, position, pdfWidth, pdfImgHeight);
        heightLeft -= pdfHeight;
      }
 
      pdf.save(`Report_${reportData.registrationNumber || "Vehicle"}.pdf`);
 
      spacers.forEach(s => s.remove());
      input.style.width = originalWidth;
 
    } catch (error) {
      console.error("PDF Error:", error);
      alert("Error generating PDF.");
    } finally {
      allImgs.forEach((img, i) => {
        if (originalSrcs[i]) img.src = originalSrcs[i];
      });
      setIsGeneratingPdf(false);
    }
  };
 
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-5xl max-h-[95vh] overflow-y-auto bg-white p-0">
        {reportLoading ? (
          <div className="p-20 flex flex-col items-center gap-4">
            <Loader2 className="w-10 h-10 animate-spin text-blue-600" />
            <Skeleton className="h-64 w-full" />
            <p className="text-slate-500 font-bold uppercase text-xs">Generating Report...</p>
          </div>
        ) : reportData ? (
          <div className="relative">
            <div className="sticky top-0 z-50 bg-white border-b p-4 flex justify-between items-center no-print">
              <DialogTitle className="flex items-center gap-2 font-bold text-slate-700">
                <FileText className="text-blue-900" /> Report Details
              </DialogTitle>
              <Button onClick={downloadPdf} disabled={isGeneratingPdf} className="bg-slate-900 hover:bg-black h-9">
                {isGeneratingPdf
                  ? "Images load ho rahi hain..."
                  : <><Download className="w-4 h-4 mr-2" /> Download PDF</>
                }
              </Button>
            </div>
 
            <div ref={reportRef} className="p-0 bg-white w-full">
              <div className="bg-[#004274] text-white p-5 flex items-center justify-between mb-8 break-avoid">
                <div className="flex items-center">
                  <span className="ml-3 font-black text-2xl tracking-tighter italic">
                    JUST<span className="text-yellow-400">2</span>CAR
                  </span>
                </div>
                <div className="flex-1 px-8 border-l border-white/20 border-r border-white/20 mx-6 text-center">
                  <p className="text-[10px] uppercase tracking-widest font-bold opacity-80">Inspection Report</p>
                  <p className="text-sm font-bold font-mono tracking-wider">{reportData._id?.toUpperCase()}</p>
                </div>
                <div className="text-right text-xs font-bold">{new Date().toLocaleDateString('en-GB')}</div>
              </div>
 
              <div className="px-10 pb-10 space-y-10">
                <div className="flex flex-col md:flex-row gap-10 items-start break-avoid">
                  <div className="w-full md:w-[45%] rounded-md overflow-hidden border shadow-sm">
                    <img src={reportData.images?.[0] || "/placeholder-car.png"} className="w-full h-auto object-cover aspect-[4/3]" alt="Main Car" />
                  </div>
                  <div className="flex-1 w-full">
                    <div className="mb-6">
                      <h1 className="text-2xl font-bold text-slate-700 uppercase tracking-tight">{reportData.brand?.name} {reportData.model?.name}</h1>
                      <p className="text-slate-500 font-medium uppercase text-sm">{reportData.variant || 'Standard'} - {getVal('registrationYear')}</p>
                    </div>
                    <div className="space-y-1.5 text-[13px]">
                      {[
                        { label: "Year Of Manufacturing", value: reportData.year },
                        { label: "No. Of Owner(S)", value: reportData.noOfOwners || "1" },
                        { label: "Duplicate Key", value: reportData.duplicateKey ? "Yes" : "No" },
                        { label: "KM", value: reportData.kmDriven || reportData.inspectionReport?.odometerReading },
                        { label: "Fuel Type", value: reportData.fuelType },
                        { label: "Reg. State", value: reportData.registrationState || "N/A" },
                        { label: "Reg. City", value: reportData.city || "N/A" },
                        { label: "Insurance Type", value: reportData.insuranceType || "N/A" },
                        { label: "Insurance Expiry", value: reportData.insuranceExpiry ? new Date(reportData.insuranceExpiry).toLocaleDateString('en-GB') : "N/A" },
                        { label: "Mismatch In Insurance", value: reportData.insuranceMismatch || "N/A" },
                        { label: "RC Availability", value: reportData.rcAvailable ? "Original" : "N/A" },
                        { label: "Road Tax Paid", value: reportData.roadTaxPaid || "OTT/LTT" },
                        { label: "Road Tax Date (Validity)", value: reportData.roadTaxValidity ? new Date(reportData.roadTaxValidity).toLocaleDateString() : "N/A" },
                        { label: "CNG/LPG Fitment In RC", value: reportData.cngLpgFitmentInRC ? "Yes" : "N/A" },
                      ].map((item, idx) => (
                        <div key={idx} className="flex">
                          <span className="w-[180px] text-slate-500 font-medium">{item.label}</span>
                          <span className="w-6 text-slate-800 font-bold">:</span>
                          <span className="flex-1 font-bold text-slate-800 uppercase">{item.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
 
                <div className="space-y-2 break-avoid">
                  <h3 className="text-[#004274] font-bold border-b pb-1 text-sm uppercase tracking-tight">Positive Highlights</h3>
                  <p className="text-sm text-slate-600 leading-relaxed font-medium">
                    Engine Sound is healthy | Non-Accidental | Original Paint | Tyres in good condition
                  </p>
                </div>
 
                <div className="space-y-3 break-avoid">
                  <h3 className="text-[#004274] font-bold text-sm uppercase">Car Details</h3>
                  <div className="border border-slate-200 rounded overflow-hidden">
                    <table className="w-full text-left border-collapse text-[11px]">
                      <tbody>
                        {[
                          { l1: "Registration Number", v1: getVal('registrationNumber'), l2: "RTO", v2: getVal('rtoOffice') },
                          { l1: "City", v1: getVal('city'), l2: "RTO NOC Issued", v2: getVal('rtoNocIssued') },
                          { l1: "Inspection At", v1: getVal('inspectionLocation'), l2: "Under Hypothecation", v2: getVal('underHypothecation') },
                          { l1: "Branch", v1: getVal('branchName'), l2: "CNG/LPG Fitment In RC", v2: getVal('cngLpgFitmentInRC') },
                          { l1: "To Be Scrapped", v1: getVal('toBeScrapped'), l2: "Chassis Number Embossing", v2: getVal('chassisEmbossingStatus') },
                          { l1: "Manufacturing Month", v1: getVal('manufacturingMonth'), l2: "Registration Month", v2: getVal('registrationMonth') },
                          { l1: "Registration Year", v1: getVal('registrationYear'), l2: "Fitness Upto", v2: getVal('fitnessUpto') },
                          { l1: "RC Condition", v1: getVal('rcCondition'), l2: "", v2: "" },
                        ].map((row, i) => (
                          <tr key={i} className={i % 2 === 0 ? "bg-slate-50" : "bg-white"}>
                            <td className="p-2 border border-slate-200 text-slate-500 w-[20%]">{row.l1}</td>
                            <td className="p-2 border border-slate-200 font-bold text-slate-800 w-[30%] uppercase">{row.v1}</td>
                            {row.l2 && (
                              <>
                                <td className="p-2 border border-slate-200 text-slate-500 w-[20%]">{row.l2}</td>
                                <td className="p-2 border border-slate-200 font-bold text-slate-800 w-[30%] uppercase">{row.v2}</td>
                              </>
                            )}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
 
                <div className="space-y-4 break-avoid">
                  <h3 className="text-[#004274] font-bold text-sm uppercase">Summary</h3>
                  <div className="flex justify-center bg-white">
                    <img src="/car-layout.png" alt="Car Summary" className="w-full max-w-2xl h-auto" />
                  </div>
                </div>
 
                <div className="space-y-4 pt-6">
                  <h3 className="text-lg font-extrabold text-slate-800 border-b-2 border-slate-100 pb-2 uppercase tracking-tighter">Detailed Inspection Audit</h3>
                  <div className="border border-slate-200 rounded overflow-hidden shadow-sm">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-[#004274] text-white text-[10px] uppercase font-bold tracking-widest break-avoid">
                          <th className="p-3 border-r border-blue-900">Part</th>
                          <th className="p-3 border-r border-blue-900">Subpart</th>
                          <th className="p-3 text-center border-r border-blue-900">Status</th>
                          <th className="p-3">Work Done / Current Condition</th>
                        </tr>
                      </thead>
                      <tbody className="text-[11px]">
                        {allParts.map((p, idx) => {
                          const partData = getPartDataSafely(reportData.inspectionReport?.inspectionData, p.id);
                          const status = partData?.status;
                          return (
                            <tr key={idx} className={`${idx % 2 === 0 ? "bg-white" : "bg-slate-50"} break-avoid`}>
                              <td className="p-2.5 border font-bold text-slate-600">{p.category}</td>
                              <td className="p-2.5 border text-slate-700">{p.label}</td>
                              <td className="p-2.5 border text-center">
                                {status === "ok" ? (
                                  <div className="bg-green-100 text-green-700 rounded-full w-6 h-6 flex items-center justify-center mx-auto shadow-sm"><Check className="w-4 h-4" /></div>
                                ) : status === "not_ok" ? (
                                  <div className="bg-red-100 text-red-700 rounded-full w-6 h-6 flex items-center justify-center mx-auto shadow-sm"><X className="w-4 h-4" /></div>
                                ) : (
                                  <span className="text-slate-400">-</span>
                                )}
                              </td>
                              <td className={`p-2.5 border font-medium ${status === 'not_ok' ? 'text-red-500 italic' : 'text-slate-500'}`}>
                                {getWorkDoneText(partData)}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
 
                <div className="space-y-4 pt-8">
                  <h3 className="text-lg font-extrabold text-slate-800 border-b-2 border-slate-100 pb-2 uppercase tracking-tighter">Visual Evidence</h3>
                  <div className="flex flex-wrap gap-6">
                    {getAllCapturedPhotos(reportData.inspectionReport?.inspectionData).map((photo: any, i: number) => (
                      <div key={i} className="space-y-2 border p-2 rounded bg-slate-50 shadow-sm break-avoid w-[30%] min-w-[200px] flex flex-col">
                        <div className="aspect-video rounded overflow-hidden bg-gray-200">
                          <img src={photo.url} className="w-full h-full object-cover" alt={photo.label} />
                        </div>
                        <div className="pt-2 text-center">
                          <p className="text-[10px] font-bold text-slate-600 uppercase leading-tight px-1">{photo.label}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
 
                <div className="pt-10 border-t flex justify-between text-[10px] text-slate-400 font-bold uppercase tracking-widest break-avoid">
                  <p>Just2Car Inspection Services PVT. LTD.</p>
                  <p>Generated: {new Date().toLocaleString()}</p>
                </div>
              </div>
            </div>
 
            <DialogFooter className="p-6 bg-white border-t sticky bottom-0 z-50 no-print">
              <Button variant="outline" onClick={() => onOpenChange(false)} className="flex-1">Close Preview</Button>
              {reportData.status !== "live" && (
                <Button
                  className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold"
                  onClick={() => {
                    const avg = ((reportData.inspectionReport?.exteriorScore || 0) + (reportData.inspectionReport?.interiorScore || 0)) / 2;
                    onApproveGoLive(reportData, avg);
                  }}>
                  <CheckCircle2 className="w-4 h-4 mr-2" /> Approve & Make Live
                </Button>
              )}
            </DialogFooter>
          </div>
        ) : null}
      </DialogContent>
    </Dialog>
  );
};
 
export default ListingVerificationReportDialog;
 