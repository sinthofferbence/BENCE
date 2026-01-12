import { Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "./MainLayout.jsx";
import Home from "./pages/Home/Home.jsx";
import BorRendeles from "./pages/BorRendeles.jsx";
import Bejelentkezes from "./pages/Bejelentkezes.jsx";
import BorTura from "./pages/BorTura.jsx";


export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/borrendeles" element={<BorRendeles />} />
        <Route path="*" element={<Navigate to="/" replace />} />
        <Route path="/bejelentkezes" element={<Bejelentkezes />} />
        <Route path="/bortura" element={<BorTura />} />
      </Route>
    </Routes>
  );
}
