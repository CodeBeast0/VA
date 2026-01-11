import React, { useContext } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import SignUp from "./pages/SignUp";
import SignIn from "./pages/SignIn";
import Home from "./pages/Home";
import { Toaster } from "react-hot-toast";
import Customize from "./pages/Customize";
import { userDataContext } from "./context/UserContext";
import Customize2 from "./pages/Customize2";
import Instruction from "./pages/Instruction";


const App = () => {
  const { userData, setUserData } = useContext(userDataContext)
  return (
    <>
      <Toaster position="top-center" reverseOrder={false} />
      <Routes>
        <Route path="/signup" element={!userData ? <SignUp /> : <Navigate to={"/"} />} />
        <Route path="/signin" element={!userData ? <SignIn /> : <Navigate to={"/"} />} />
        <Route path="/customize" element={userData ? <Customize /> : <Navigate to={"/signup"} />} />
        <Route path="/instruction" element={userData ? <Instruction /> : <Navigate to={"/signup"} />} />
        <Route path="/customize2" element={userData ? <Customize2 /> : <Navigate to={"/signup"} />} />
        <Route path="/" element={(userData?.assistantImage && userData?.assistantName) ? <Home /> : <Navigate to='/customize' />} />
      </Routes>
    </>
  );
};

export default App;
