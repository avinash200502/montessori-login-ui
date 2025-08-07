import React, { useEffect } from "react";
import { motion, useAnimation } from "framer-motion";
import logo from "../assets/logo.png";

const gradientColors = [
  "#3061FF", // Deep Blue
  "#D02FB6", // Vivid Magenta
  "#6C1E90", // Purple
  "#A044A2", // Soft Violet Pink
  "#0C0C0F", // Dark Background
];

const Login = () => {
  const controls = useAnimation();

  useEffect(() => {
    controls.start({
      backgroundPosition: [
        "0% 50%",
        "25% 50%",
        "50% 50%",
        "75% 50%",
        "100% 50%",
        "75% 50%",
        "50% 50%",
        "25% 50%",
        "0% 50%",
      ],
      backgroundSize: [
        "1800% 1800%",
        "1850% 1850%",
        "1800% 1800%",
        "1750% 1750%",
        "1800% 1800%",
      ],
      filter: [
        "brightness(1)",
        "brightness(1.05)",
        "brightness(1)",
        "brightness(0.95)",
        "brightness(1)",
      ],
      transition: {
        duration: 40,
        ease: "easeInOut",
        repeat: Infinity,
        repeatType: "mirror",
      },
    });
  }, [controls]);

  return (
    <motion.div
      className="min-h-screen w-full flex flex-col"
      style={{
        background: `linear-gradient(270deg, ${gradientColors.join(", ")})`,
        backgroundSize: "1800% 1800%",
      }}
      animate={controls}
    >
      {/* Welcome section on top */}
      <motion.div
        className="w-full flex flex-col justify-center items-center p-10 text-white drop-shadow-lg"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <img src={logo} alt="Montessori Logo" className="w-28 mb-6 animate-bounce" />
        <h1 className="text-4xl md:text-5xl font-bold">Welcome to Montessori</h1>
        <p className="mt-4 text-lg max-w-md text-center">
          Manage students, teachers, events, and everything with ease. Log in to your Montessori dashboard.
        </p>
      </motion.div>

      {/* Login form below welcome */}
      <motion.div
        className="w-full flex flex-col justify-center items-center p-10 rounded-lg"
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        style={{
          backgroundColor: "transparent", // fully transparent container, no shadow
          boxShadow: "none",
        }}
      >
        <form className="w-full max-w-md space-y-6 bg-transparent">
          <motion.div
            className="relative"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <label className="block text-white font-medium mb-1">Email</label>
            <input
              type="email"
              className="w-full px-4 py-3 rounded-md border border-gray-300 bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#3061FF]"
              placeholder="Enter your email"
              autoComplete="email"
              required
            />
          </motion.div>

          <motion.div
            className="relative"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <label className="block text-white font-medium mb-1">Password</label>
            <input
              type="password"
              className="w-full px-4 py-3 rounded-md border border-gray-300 bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#3061FF]"
              placeholder="Enter your password"
              autoComplete="current-password"
              required
            />
          </motion.div>

          <motion.button
            type="submit"
            className="w-full bg-[#3061FF] text-white py-3 rounded-md font-semibold hover:bg-[#D02FB6] transition"
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.2 }}
          >
            Login
          </motion.button>

          <p className="text-center text-sm text-[#D02FB6] hover:underline cursor-pointer select-none">
            Forgot your password?
          </p>
        </form>
      </motion.div>

      {/* Footer */}
      <footer className="w-full mt-8 py-4 text-center text-xs text-white drop-shadow-md select-none">
        Copyright © 2020 - 2025 Reliance Corporation. All Rights Reserved.
      </footer>
    </motion.div>
  );
};

export default Login;
