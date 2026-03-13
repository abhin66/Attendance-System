import { useState } from "react";
import AdminLayout from "@/components/AdminLayout";
import { getRecords, clearRecords, AttendanceRecord } from "@/lib/attendance";
import { Search, Trash2, Download, CalendarDays } from "lucide-react";

const AttendanceRecords = () => {
  const [records, setRecords] = useState<AttendanceRecord[]>(getRecords());
  const [search, setSearch] = useState("");
  const [dateFilter, setDateFilter] = useState("");

  const filtered = records.filter((r) => {
    const matchSearch = r.name.toLowerCase().includes(search.toLowerCase());
    const matchDate = dateFilter ? r.date === dateFilter : true;
    return matchSearch && matchDate;
  });

  const handleClear = () => {
    if (confirm("Clear all attendance records?")) {
      clearRecords();
      setRecords([]);
    }
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(filtered, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "attendance_records.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-display font-bold text-foreground">Attendance Records</h2>
          <p className="text-muted-foreground mt-1">View and manage faculty attendance</p>
        </div>

        {/* Filters */}
        <div className="glass-card-strong rounded-2xl p-4 flex flex-col sm:flex-row gap-3 animate-fade-up">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search by name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-muted/50 border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm text-foreground"
            />
          </div>
          <div className="relative">
            <CalendarDays className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="date"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="pl-10 pr-4 py-2.5 rounded-xl bg-muted/50 border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm text-foreground"
            />
          </div>
          <button onClick={handleExport} className="flex items-center gap-2 gradient-primary text-primary-foreground font-medium px-4 py-2.5 rounded-xl hover-lift text-sm">
            <Download className="w-4 h-4" /> Export
          </button>
          <button onClick={handleClear} className="flex items-center gap-2 bg-destructive/10 text-destructive font-medium px-4 py-2.5 rounded-xl hover:bg-destructive/20 transition-colors text-sm">
            <Trash2 className="w-4 h-4" /> Clear
          </button>
        </div>

        {/* Table */}
        <div className="glass-card-strong rounded-2xl overflow-hidden animate-fade-up-delay-1">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left px-6 py-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Name</th>
                  <th className="text-left px-6 py-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Date</th>
                  <th className="text-left px-6 py-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Time</th>
                  <th className="text-left px-6 py-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="text-center py-12 text-muted-foreground">No records found</td>
                  </tr>
                ) : (
                  filtered.map((r, i) => (
                    <tr key={i} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                      <td className="px-6 py-4 text-sm font-medium text-foreground">{r.name}</td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">{r.date}</td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">{r.time}</td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-success/10 text-success">
                          {r.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AttendanceRecords;
