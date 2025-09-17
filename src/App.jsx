import AppRoutes from "./routes/AppRoutes";
import { ToastContainer } from "react-toastify";
function App() {
  return (
    <>
      <ToastContainer autoClose={1500} position="bottom-right" />
      <AppRoutes />
    </>
  );
}

export default App;
