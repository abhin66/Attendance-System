import { useState } from "react";
import AdminLayout from "@/components/AdminLayout";
import { getTodayCode } from "@/lib/attendance";
import { QRCodeSVG } from "qrcode.react";
import { Download, RefreshCw, QrCode } from "lucide-react";

const GenerateQR = () => {
  const [code, setCode] = useState(getTodayCode());
  const [key, setKey] = useState(0);

  const handleRefresh = () => {
    setCode(getTodayCode());
    setKey((k) => k + 1);
  };

  const handleDownload = () => {
    const svg = document.querySelector("#qr-container svg") as SVGElement;
    if (!svg) return;
    const serializer = new XMLSerializer();
    const source = serializer.serializeToString(svg);
    const blob = new Blob([source], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${code}.svg`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <AdminLayout>
      <div className="max-w-xl mx-auto space-y-8">
        <div className="text-center">
          <h2 className="text-2xl font-display font-bold text-foreground">Generate Attendance QR</h2>
          <p className="text-muted-foreground mt-1">Generate a QR code for today's attendance</p>
        </div>

        <div className="glass-card-strong rounded-2xl p-8 text-center animate-fade-up" id="qr-container" key={key}>
          <div className="inline-block p-6 bg-card rounded-2xl shadow-md mb-6">
            <QRCodeSVG value={code} size={220} level="H" />
          </div>
          <p className="text-sm font-mono text-muted-foreground mb-2">{code}</p>
          <p className="text-xs text-muted-foreground">
            {new Date().toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
          </p>
        </div>

        <div className="flex gap-4 justify-center">
          <button onClick={handleDownload} className="flex items-center gap-2 gradient-primary text-primary-foreground font-semibold px-6 py-3 rounded-xl hover-lift">
            <Download className="w-4 h-4" /> Download QR
          </button>
          <button onClick={handleRefresh} className="flex items-center gap-2 bg-secondary text-secondary-foreground font-semibold px-6 py-3 rounded-xl hover-lift">
            <RefreshCw className="w-4 h-4" /> Refresh
          </button>
        </div>
      </div>
    </AdminLayout>
  );
};

export default GenerateQR;
