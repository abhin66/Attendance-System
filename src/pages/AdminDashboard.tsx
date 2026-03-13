import AdminLayout from "@/components/AdminLayout";
import { getRecords, getTodayCount, getLastAttendanceTime } from "@/lib/attendance";
import { Users, ClipboardList, Clock } from "lucide-react";

const AdminDashboard = () => {
  const totalRecords = getRecords().length;
  const todayCount = getTodayCount();
  const lastTime = getLastAttendanceTime();

  const stats = [
    { icon: Users, label: "Check-ins Today", value: todayCount, color: "from-primary to-accent" },
    { icon: ClipboardList, label: "Total Records", value: totalRecords, color: "from-accent to-primary" },
    { icon: Clock, label: "Last Attendance", value: lastTime || "N/A", color: "from-primary to-primary" },
  ];

  return (
    <AdminLayout>
      <div className="space-y-8">
        <div>
          <h2 className="text-2xl font-display font-bold text-foreground">Dashboard</h2>
          <p className="text-muted-foreground mt-1">Overview of faculty attendance</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map(({ icon: Icon, label, value, color }, i) => (
            <div
              key={label}
              className={`glass-card-strong rounded-2xl p-6 hover-lift animate-fade-up${i > 0 ? `-delay-${i}` : ""}`}
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mb-4`}>
                <Icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <p className="text-sm text-muted-foreground font-medium">{label}</p>
              <p className="text-2xl font-display font-bold text-foreground mt-1">{value}</p>
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;
