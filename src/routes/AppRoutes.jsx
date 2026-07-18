import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "../pages/public/Home/Home";
import Login from "../pages/public/Login/Login";
import Schedule from "../pages/public/Schedule/Schedule";
import NotFound from "../pages/public/NotFound/NotFound";

import Dashboard from "../pages/admin/Dashboard/Dashboard";
import Appointments from "../pages/admin/Appointments/Appointments";
import Clients from "../pages/admin/Clients/Clients";
import Settings from "../pages/admin/Settings/Settings";

function AppRoutes() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/schedule" element={<Schedule />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="*" element={<NotFound />} />
                <Route path="/appointments" element={<Appointments />} />
                <Route path="/clients" element={<Clients />} />
                <Route path="/settings" element={<Settings />} />
            </Routes>
        </BrowserRouter>
    );
}

export default AppRoutes;