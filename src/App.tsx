
import { ToastContainer } from "react-toastify";
import { UserPage } from "./pages/users/UserPage";


function App() {
  return (
    <>
      <UserPage />
      <ToastContainer
        position="top-right"
        autoClose={3000}
        theme="dark"
        closeOnClick
        pauseOnHover
      />
    </>
  );
}

export default App;
