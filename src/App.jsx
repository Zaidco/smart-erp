import { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import PageHeader from "./components/PageHeader";
import StatCard from "./components/StatCard";

// Simple Nav
const pages = [
  { key: "dashboard", label: "Dashboard" },
  { key: "admissions", label: "Admissions" },
  { key: "fees", label: "Fees" },
  { key: "hostel", label: "Hostel" },
  { key: "exams", label: "Exams" },
];

// Helper to persist demo data
const loadData = (key, fallback) =>
  JSON.parse(localStorage.getItem(key)) || fallback;
const saveData = (key, value) =>
  localStorage.setItem(key, JSON.stringify(value));

export default function App() {
  const [currentPage, setCurrentPage] = useState("dashboard");
  const [students, setStudents] = useState(loadData("students", []));
  const [fees, setFees] = useState(loadData("fees", []));
  const [hostel, setHostel] = useState(loadData("hostel", []));

  useEffect(() => saveData("students", students), [students]);
  useEffect(() => saveData("fees", fees), [fees]);
  useEffect(() => saveData("hostel", hostel), [hostel]);

  return (
    <div className="flex min-h-screen bg-gray-50 text-gray-900">
      {/* Sidebar */}
      <Sidebar
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        pages={pages}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        <Topbar />

        <main className="flex-1 p-6">
          {currentPage === "dashboard" && (
            <Dashboard students={students} fees={fees} hostel={hostel} />
          )}
          {currentPage === "admissions" && (
            <Admissions students={students} setStudents={setStudents} />
          )}
          {currentPage === "fees" && <Fees fees={fees} setFees={setFees} />}
          {currentPage === "hostel" && (
            <Hostel hostel={hostel} setHostel={setHostel} />
          )}
          {currentPage === "exams" && <Exams />}
        </main>
      </div>
    </div>
  );
}

/* ---------- Dashboard ---------- */
function Dashboard({ students, fees, hostel }) {
  return (
    <div>
      <PageHeader
        title="Dashboard"
        subtitle="Quick overview of your institution"
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        <StatCard title="Students" value={students.length} color="blue" />
        <StatCard
          title="Fees Collected"
          value={`₹${fees.reduce((sum, f) => sum + Number(f.amount || 0), 0)}`}
          color="green"
        />
        <StatCard
          title="Hostel Occupancy"
          value={hostel.length}
          color="yellow"
        />
      </div>
    </div>
  );
}

/* ---------- Admissions ---------- */
function Admissions({ students, setStudents }) {
  const [form, setForm] = useState({ name: "", roll: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.roll) return;
    setStudents([...students, form]);
    setForm({ name: "", roll: "" });

    // TODO: POST /api/students
  };

  return (
    <div>
      <PageHeader title="Admission Form" subtitle="Add new student" />

      <form onSubmit={handleSubmit} className="space-y-4 max-w-md mt-6">
        <input
          type="text"
          placeholder="Student Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full border rounded px-3 py-2"
        />
        <input
          type="text"
          placeholder="Roll No"
          value={form.roll}
          onChange={(e) => setForm({ ...form, roll: e.target.value })}
          className="w-full border rounded px-3 py-2"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Add Student
        </button>
      </form>

      <ul className="mt-6 space-y-2">
        {students.map((s, i) => (
          <li key={i} className="border p-2 rounded bg-white">
            {s.roll} — {s.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- Fees ---------- */
function Fees({ fees, setFees }) {
  const [form, setForm] = useState({ roll: "", amount: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.roll || !form.amount) return;
    setFees([...fees, form]);
    setForm({ roll: "", amount: "" });

    // TODO: POST /api/fees
  };

  return (
    <div>
      <PageHeader title="Fee Collection" subtitle="Record student payments" />

      <form onSubmit={handleSubmit} className="space-y-4 max-w-md mt-6">
        <input
          type="text"
          placeholder="Roll No"
          value={form.roll}
          onChange={(e) => setForm({ ...form, roll: e.target.value })}
          className="w-full border rounded px-3 py-2"
        />
        <input
          type="number"
          placeholder="Amount"
          value={form.amount}
          onChange={(e) => setForm({ ...form, amount: e.target.value })}
          className="w-full border rounded px-3 py-2"
        />
        <button
          type="submit"
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Collect Fee
        </button>
      </form>

      <ul className="mt-6 space-y-2">
        {fees.map((f, i) => (
          <li key={i} className="border p-2 rounded bg-white">
            {f.roll} — ₹{f.amount}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- Hostel ---------- */
function Hostel({ hostel, setHostel }) {
  const [form, setForm] = useState({ roll: "", room: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.roll || !form.room) return;
    setHostel([...hostel, form]);
    setForm({ roll: "", room: "" });

    // TODO: POST /api/hostel
  };

  return (
    <div>
      <PageHeader
        title="Hostel Allocation"
        subtitle="Assign rooms to students"
      />

      <form onSubmit={handleSubmit} className="space-y-4 max-w-md mt-6">
        <input
          type="text"
          placeholder="Roll No"
          value={form.roll}
          onChange={(e) => setForm({ ...form, roll: e.target.value })}
          className="w-full border rounded px-3 py-2"
        />
        <input
          type="text"
          placeholder="Room No"
          value={form.room}
          onChange={(e) => setForm({ ...form, room: e.target.value })}
          className="w-full border rounded px-3 py-2"
        />
        <button
          type="submit"
          className="bg-yellow-500 text-white px-4 py-2 rounded"
        >
          Allocate
        </button>
      </form>

      <ul className="mt-6 space-y-2">
        {hostel.map((h, i) => (
          <li key={i} className="border p-2 rounded bg-white">
            {h.roll} → Room {h.room}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- Exams ---------- */
function Exams() {
  return (
    <div>
      <PageHeader title="Examination Records" subtitle="Manage exam details" />
      <p className="text-gray-600 mt-6">Coming soon…</p>
    </div>
  );
}
