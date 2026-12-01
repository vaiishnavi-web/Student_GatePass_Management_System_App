export const departments = ["Computer Engg", "Mechanical", "Electrical", "Civil", "IT"];
export const reasons = ["Medical", "Home", "Personal Work", "Official Work", "Family Function", "Other"];
export const roles = [
  { role: "Student", icon: "cap", name: "Aditi Sharma" },
  { role: "HOD", icon: "users", name: "Prof. S. K. Joshi" },
  { role: "Principal", icon: "shield", name: "Dr. M. R. Deshmukh" },
  { role: "Guard", icon: "door", name: "Ramesh (Gate Guard)" },
];

export const seedRequests = [
  { id: "GP25052401", name: "Aditi Sharma", roll: "CE2101", dept: "Computer Engg", reason: "Medical", note: "Doctor appointment", outTime: "10:15 AM", status: "Approved", time: "09:00 AM", decidedBy: "HOD · Prof. S. K. Joshi", remark: "Take care" },
  { id: "GP25052402", name: "Rohan Meshram", roll: "ME2105", dept: "Mechanical", reason: "Home", note: "Going home for a family visit", outTime: "09:45 AM", status: "Pending", time: "08:50 AM" },
  { id: "GP25052403", name: "Sahil Wankhede", roll: "CV2208", dept: "Civil", reason: "Official Work", note: "Site visit paperwork", outTime: "09:30 AM", status: "Completed", time: "08:30 AM", decidedBy: "HOD · Dr. A. B. Kale", remark: "", exitedAt: "09:34 AM" },
  { id: "GP25052404", name: "Neha Tembhurne", roll: "EE2012", dept: "Electrical", reason: "Personal Work", note: "Bank work", outTime: "09:20 AM", status: "Rejected", time: "08:40 AM", decidedBy: "HOD · Prof. P. R. Rao", remark: "Internal exam in progress" },
  { id: "GP25052405", name: "Pooja Raut", roll: "IT2110", dept: "IT", reason: "Family Function", note: "Cousin's wedding", outTime: "09:10 AM", status: "Approved", time: "08:20 AM", decidedBy: "Principal · Dr. M. R. Deshmukh", remark: "" },
];

export const navFor = {
  Student: [
    { icon: "grid", label: "Dashboard" }, { icon: "plus", label: "New Gate Pass" },
    { icon: "list", label: "My Passes" }, { icon: "gear", label: "Settings" }, { icon: "logout", label: "Logout" },
  ],
  HOD: [
    { icon: "grid", label: "Dashboard" }, { icon: "pass", label: "Requests" },
    { icon: "chart", label: "Reports" }, { icon: "gear", label: "Settings" }, { icon: "logout", label: "Logout" },
  ],
  Guard: [
    { icon: "scan", label: "Verify Pass" }, { icon: "door", label: "Exit Log" }, { icon: "gear", label: "Settings" }, { icon: "logout", label: "Logout" },
  ],
};
navFor.Principal = navFor.HOD;

export const passPayload = (id) => `GATEPASS:${id}`;
export const idFromScan = (text) => {
  const s = String(text).trim().toUpperCase();
  return s.startsWith("GATEPASS:") ? s.slice(9) : s;
};

export const fmtTime = (d = new Date()) =>
  d.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: true }).toUpperCase();

export const to12 = (hhmm) => {
  const [h, m] = hhmm.split(":").map(Number);
  return `${String(h % 12 || 12).padStart(2, "0")}:${String(m).padStart(2, "0")} ${h >= 12 ? "PM" : "AM"}`;
};

export const makePassId = (n) => {
  const d = new Date(), p = (x) => String(x).padStart(2, "0");
  return `GP${String(d.getFullYear()).slice(2)}${p(d.getMonth() + 1)}${p(d.getDate())}${p(n)}`;
};

export const visibleFor = (user, list) => (user.role === "HOD" ? list.filter((r) => r.dept === user.dept) : list);
