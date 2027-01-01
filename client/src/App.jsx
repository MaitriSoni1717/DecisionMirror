import { Routes, Route } from "react-router-dom";

function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-primary">
          DecisionMirror
        </h1>

        <p className="mt-3 text-muted">
          From Decisions to Real-World Outcomes.
        </p>
      </div>
    </div>
  );
}

function Dashboard() {
  return (
    <div className="min-h-screen p-10">
      <h1 className="text-3xl font-bold">
        Dashboard
      </h1>

      <p className="mt-2 text-muted">
        Welcome to your DecisionMirror dashboard.
      </p>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/dashboard" element={<Dashboard />} />
    </Routes>
  );
}