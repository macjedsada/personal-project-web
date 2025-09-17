import { Outlet } from "react-router";
import MainNav from "../components/MainNav";
import MainFooter from "../components/MainFooter";

const LayoutUser = () => {
  return (
    <div>
      <MainNav />
      <Outlet />
      <MainFooter />
    </div>
  );
};
export default LayoutUser;
