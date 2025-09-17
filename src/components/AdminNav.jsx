import Logo from "../assets/logo.png";
const AdminNav = () => {
  return (
    <div className="navbar bg-base-100 shadow-sm">
      <div className="flex-1">
        <img src={Logo} className="w-16 ml-8 " />
      </div>
      <div className="flex-none">
        <div className="dropdown ">
          <div tabIndex={0} role="button" className="avatar">
            <div className="w-10 rounded-full mr-8">
              <img
                alt="Tailwind CSS Navbar component"
                src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
              />
            </div>
            {/* <div aria-label="success" className="status status-success "></div> */}
          </div>
        </div>
      </div>
    </div>
  );
};
export default AdminNav;
