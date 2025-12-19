// supabase: sainttsquared@gmail.com
// 0Hwq2YQ2vdxRWOiV

import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";

export default function PasswordInput() {
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState("");

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="relative grid">
      <label
        htmlFor="password"
        className="font-bold tracking-wider pl-1 text-[#514f4f] text-sm"
      >
        Password
      </label>
      <input
        id="password"
        name="password"
        type={showPassword ? "text" : "password"}
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Enter Password"
        className="border rounded-md text-gray-700 py-1.5 pl-3  focus:border-black focus:outline focus:outline-black mt-1"
      />
      <button
        type="button"
        onClick={togglePasswordVisibility}
        className="absolute inset-y-11 right-0 pr-3 flex items-center text-gray-500 hover:text-gray-700 cursor-pointer"
        aria-label={showPassword ? "Hide password" : "Show password"}
      >
        {showPassword ? <Eye /> :  <EyeOff />}
      </button>
    </div>
  );
}
