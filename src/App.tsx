
import Home from "./pages/Home";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer } from "react-toastify";

export default function App() {
  return (
    <>
      <Home />
      <ToastContainer position="top-right" autoClose={2000} />
    </>
  );
}
