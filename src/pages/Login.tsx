import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "@/lib/auth";
import { QrCode, Shield, Clock, Users } from "lucide-react";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"admin" | "faculty">("admin");
  const [error, setError] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const user = login(email, password);
    if (!user) {
      setError("Invalid credentials. Please try again.");
      return;
    }
    if (user.role !== role) {
      setError("Role mismatch. Please select the correct role.");
      return;
    }
    navigate(user.role === "admin" ? "/admin" : "/scan");
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Left Panel */}
      <div className="lg:w-1/2 gradient-primary flex flex-col items-center justify-center p-8 lg:p-16 text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full border border-primary-foreground/20"
              style={{
                width: `${60 + i * 40}px`,
                height: `${60 + i * 40}px`,
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
              }}
            />
          ))}
        </div>
        <div className="relative z-10 text-center max-w-md">
          <div className="w-20 h-20 rounded-2xl bg-primary-foreground/20 backdrop-blur-sm flex items-center justify-center mx-auto mb-8 animate-fade-up">
            <QrCode className="w-10 h-10" />
          </div>
          <h1 className="text-3xl lg:text-4xl font-display font-bold mb-4 animate-fade-up">
            QR Faculty Attendance System
          </h1>
          <p className="text-lg opacity-90 mb-12 animate-fade-up-delay-1">
            Smart, Secure and Contactless Faculty Attendance
          </p>
          <div className="grid grid-cols-3 gap-4 animate-fade-up-delay-2">
            {[
              { icon: Shield, label: "Secure" },
              { icon: Clock, label: "Real-time" },
              { icon: Users, label: "Easy" },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex flex-col items-center gap-2 bg-primary-foreground/10 backdrop-blur-sm rounded-xl p-4">
                <Icon className="w-6 h-6" />
                <span className="text-sm font-medium">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Panel */}
      <div className="lg:w-1/2 flex items-center justify-center p-8 lg:p-16 gradient-bg">
        <div className="glass-card-strong rounded-2xl p-8 lg:p-10 w-full max-w-md animate-fade-up">
          <h2 className="text-2xl font-display font-bold text-foreground mb-2">Welcome Back</h2>
          <p className="text-muted-foreground mb-8">Sign in to continue</p>

          {error && (
            <div className="bg-destructive/10 text-destructive rounded-lg p-3 mb-6 text-sm">{error}</div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-muted/50 border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-foreground"
                placeholder="Enter your email"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-muted/50 border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-foreground"
                placeholder="Enter your password"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Role</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as "admin" | "faculty")}
                className="w-full px-4 py-3 rounded-xl bg-muted/50 border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-foreground"
              >
                <option value="admin">Admin</option>
                <option value="faculty">Faculty</option>
              </select>
            </div>
            <button
              type="submit"
              className="w-full gradient-primary text-primary-foreground font-semibold py-3 rounded-xl hover-lift hover:shadow-primary/30 transition-all"
            >
              Sign In
            </button>
          </form>

          <p className="text-xs text-muted-foreground mt-6 text-center">
            Admin: admin@college.com / admin123<br />
            Faculty: raj.kumar@college.com / faculty123 (+ 9 more faculty accounts)
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
