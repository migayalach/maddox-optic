import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import { Login, Dashboard, Patients, History, Orders, Users } from "../pages";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Login sin navbar */}
        <Route path="/" element={<Login />} />

        {/* Páginas con navbar y footer */}
        <Route element={<MainLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/patients" element={<Patients />} />
          <Route path="/history" element={<History />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/users" element={<Users />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
