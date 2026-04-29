import { Navigate, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import ClinicaEstetica from "./pages/ClinicaEstetica";
import Odontologia from "./pages/Odontologia";
import Japones from "./pages/Japones";
import Psicologia from "./pages/Psicologia";
import Restaurante from "./pages/Restaurante";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/clinica-estetica" element={<ClinicaEstetica />} />
      <Route path="/odontologia" element={<Odontologia />} />
      <Route path="/japones" element={<Japones />} />
      <Route path="/psicologia" element={<Psicologia />} />
      <Route path="/restaurante" element={<Restaurante />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
