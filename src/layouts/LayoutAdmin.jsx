import { Outlet } from "react-router";
import AdminNav from "../components/AdminNav";

const LayoutAdmin = () => {
  return (
    <div>
      <AdminNav />
      <Outlet />
    </div>
  );
};
export default LayoutAdmin;
