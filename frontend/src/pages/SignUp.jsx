import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useContext } from "react";
import { userDataContext } from "../context/UserContext"

const SignUp = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const {  serverUrl ,userData, setUserData  } = useContext(userDataContext);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(`${serverUrl}/api/auth/signup`, {
        name,
        email,
        password,
      },{ withCredentials: true });

      toast.success("Account created successfully!");
      setUserData(res.data)
      setTimeout(() => {
        navigate("/customize");
      }, 1000);
    } catch (err) {
      toast.error(err.response?.data?.message || "Signup failed");
      setUserData(null)
    }
  };

  return (
    <div
      className="w-full h-[100vh] bg-gradient-to-t from-[black] to-[#030353]
    flex justify-center items-center flex-col gap-[15px]"
    >
      <div className="backdrop-blur-lg bg-white/10 border border-white/20 p-10 rounded-2xl shadow-lg max-w-sm w-full">
        <h2 className="text-3xl font-bold text-white text-center mb-6">
          Sign Up
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full px-4 py-3 rounded-xl bg-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50"
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-4 py-3 rounded-xl bg-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full px-4 py-3 rounded-xl bg-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50"
          />

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-black/70 text-white font-semibold hover:bg-black transition"
          >
            Create Account
          </button>
        </form>

        <p className="text-center text-white mt-4">
          Already have an account?{" "}
          <Link
            to="/signin"
            className="text-blue-300 hover:text-blue-400 underline"
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default SignUp;
