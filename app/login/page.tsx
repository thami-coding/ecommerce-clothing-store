import React from "react";
import LoginSignup from "../ui/login/login-signup";

export default function page() {
  return (
    <div className="h-screen bg-gradient-to-b from-white via-gray-500 to-white  flex items-center justify-center">
      <LoginSignup />
    </div>
  );
}
