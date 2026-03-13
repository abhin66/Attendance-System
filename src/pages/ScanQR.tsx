import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getUser, logout } from "@/lib/auth";
import { getTodayCode, hasAttendanceToday, saveRecord } from "@/lib/attendance";
import { Html5Qrcode } from "html5-qrcode";
import { CheckCircle2, AlertCircle, Camera, LogOut, QrCode } from "lucide-react";

const ScanQR = () => {
  const navigate = useNavigate();
  const user = getUser();
  const [status, setStatus] = useState<"idle" | "success" | "duplicate" | "invalid">("idle");
  const [scanning, setScanning] = useState(false);
  const scannerRef = useRef<Html5Qrcode | null>(null);

  useEffect(() => {
    return () => {
      if (scannerRef.current?.isScanning) {
        scannerRef.current.stop().catch(() => {});
      }
    };
  }, []);

  const startScanner = async () => {
    if (!user) return;
    setStatus("idle");
    setScanning(true);

    try {
      const scanner = new Html5Qrcode("qr-reader");
      scannerRef.current = scanner;

      await scanner.start(
        { facingMode: "environment" },
        { fps: 10, qrbox: { width: 250, height: 250 } },
        (decoded) => {
          scanner.stop().catch(() => {});
          setScanning(false);

          if (decoded !== getTodayCode()) {
            setStatus("invalid");
            return;
          }

          if (hasAttendanceToday(user.name)) {
            setStatus("duplicate");
            return;
          }

          const now = new Date();
          saveRecord({
            name: user.name,
            date: now.toISOString().split("T")[0],
            time: now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
            status: "Present",
          });
          setStatus("success");
        },
        () => {}
      );
    } catch {
      setScanning(false);
      setStatus("invalid");
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="min-h-screen gradient-bg flex flex-col">
      <header className="h-16 border-b border-border bg-card/50 backdrop-blur-sm flex items-center justify-between px-4 lg:px-8 sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg gradient-primary flex items-center justify-center">
            <QrCode className="w-4 h-4 text-primary-foreground" />
          </div>
          <span className="font-display font-semibold text-foreground">QR Attend</span>
        </div>
        <button onClick={handleLogout} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
          <LogOut className="w-4 h-4" /> Logout
        </button>
      </header>

      <main className="flex-1 flex items-center justify-center p-4">
        <div className="glass-card-strong rounded-2xl p-8 w-full max-w-md text-center animate-fade-up">
          <h2 className="text-2xl font-display font-bold text-foreground mb-2">Scan Attendance QR</h2>
          <p className="text-muted-foreground text-sm mb-6">
            Scan the QR code displayed by the admin to mark attendance.
          </p>

          {status === "idle" && !scanning && (
            <button onClick={startScanner} className="gradient-primary text-primary-foreground font-semibold px-8 py-3 rounded-xl hover-lift flex items-center gap-2 mx-auto">
              <Camera className="w-5 h-5" /> Start Scanner
            </button>
          )}

          <div id="qr-reader" className={`rounded-xl overflow-hidden my-4 ${scanning ? "" : "hidden"}`} />

          {scanning && <p className="text-sm text-muted-foreground animate-pulse">Scanning...</p>}

          {status === "success" && (
            <div className="animate-fade-up space-y-3">
              <CheckCircle2 className="w-16 h-16 text-success mx-auto" />
              <p className="text-lg font-display font-bold text-success">Attendance Marked Successfully</p>
            </div>
          )}

          {status === "duplicate" && (
            <div className="animate-fade-up space-y-3">
              <AlertCircle className="w-16 h-16 text-warning mx-auto" />
              <p className="text-lg font-display font-bold text-warning">Attendance Already Recorded Today</p>
            </div>
          )}

          {status === "invalid" && (
            <div className="animate-fade-up space-y-3">
              <AlertCircle className="w-16 h-16 text-destructive mx-auto" />
              <p className="text-lg font-display font-bold text-destructive">Invalid QR Code</p>
              <button onClick={startScanner} className="text-sm text-primary underline">Try Again</button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default ScanQR;
