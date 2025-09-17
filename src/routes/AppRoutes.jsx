import { Route, Routes } from "react-router";
import Register from "../pages/Register";
import Login from "../pages/Login";
import Home from "../pages/Home";
import LayoutUser from "../layouts/LayoutUser";
import Rooms from "../pages/Rooms";
import Dashboard from "../pages/admin/Dashboard";
import LayoutAdmin from "../layouts/LayoutAdmin";
import Purchase from "../pages/Purchase";
import Service from "../pages/Service";
import Booking from "../pages/Booking";
import ProtectedRoute from "./ProtectRoute";
import PetBooking from "../components/PetBooking";
import Success from "../pages/Success";
import History from "../pages/History";
import MyPets from "../pages/MyPets";
const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<LayoutUser />}>
        <Route index element={<Home />} />
        <Route path="register" element={<Register />} />
        <Route path="login" element={<Login />} />
        <Route path="service" element={<Service />} />
        <Route path="rooms" element={<Rooms />} />

        {/* Protect Routes */}
        <Route
          path="pet"
          element={
            <ProtectedRoute>
              <PetBooking />
            </ProtectedRoute>
          }
        />
        <Route
          path="history"
          element={
            <ProtectedRoute>
              <History />
            </ProtectedRoute>
          }
        />
        <Route
          path="mypets"
          element={
            <ProtectedRoute>
              <MyPets />
            </ProtectedRoute>
          }
        />
        <Route
          path="purchase"
          element={
            <ProtectedRoute>
              <Purchase />
            </ProtectedRoute>
          }
        />
        <Route
          path="success"
          element={
            <ProtectedRoute>
              <Success />
            </ProtectedRoute>
          }
        />
        <Route
          path="booking"
          element={
            <ProtectedRoute>
              <Booking />
            </ProtectedRoute>
          }
        />
      </Route>

      <Route path="admin" element={<LayoutAdmin />}>
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="manage" element={<p>Manage</p>} />
      </Route>
    </Routes>
  );
};
export default AppRoutes;
