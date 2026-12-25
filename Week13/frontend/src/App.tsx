import { Routes, Route } from "react-router";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Students from "./pages/Students";
import StudentDetails from "./pages/StudentDetails";
import AddStudent from "./pages/AddStudent";
import EditStudent from "./pages/EditStudent";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <div className="flex min-h-screen flex-col">

      <Navbar />

      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-8">

        <Routes>
          <Route path="/" element={<Home />} />

          <Route
            path="/students"
            element={<Students />}
          />

          <Route
            path="/students/add"
            element={<AddStudent />}
          />

          <Route
            path="/students/:id"
            element={<StudentDetails />}
          />

          <Route
            path="/students/:id/edit"
            element={<EditStudent />}
          />

          <Route path="*" element={<NotFound />} />
        </Routes>

      </main>

      <footer className="border-t border-slate-200 bg-white py-5 text-center text-sm text-slate-500">
        Student Management System | Week 13
      </footer>

    </div>
  );
}

export default App;