// src/pages/inspection/PrintReport.tsx
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const PrintReport = () => {
  const { carId } = useParams();
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    // API se car + inspection data fetch karo
    fetch(`/api/v1/inspection/report/${carId}`)
      .then(r => r.json())
      .then(res => {
        if (res.success) setData(res.data);
      });
  }, [carId]);

  if (!data) return <div>Loading...</div>;

  return (
    // Yahan apna existing ReportContent component use karo
    // Sirf report content, koi header/sidebar nahi
    <div style={{ background: "white", padding: 0 }}>
      {/* ReportContent yahan */}
    </div>
  );
};

export default PrintReport;