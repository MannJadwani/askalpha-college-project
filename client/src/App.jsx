import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import AskAlpha from "./pages/AskAlpha";
import Login from "./pages/Login";
import EmailVerify from "./pages/EmailVerify";
import ResetPassword from "./pages/ResetPassword";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const App = () => {
  return (
    <div>
      <ToastContainer />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/email-verify" element={<EmailVerify />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/app" element={<AskAlpha />} />
      </Routes>
    </div>
  );
};

export default App;
