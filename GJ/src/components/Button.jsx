import React from "react";
import { motion } from "framer-motion";

const Button = ({ children, ...props }) => (
  <motion.button
    type="submit"
    whileHover={{ scale: 1.03, boxShadow: "0px 3px 15px #D02FB6" }}
    className="w-full py-2 mt-2 mb-2 rounded-lg bg-primary hover:bg-accent transition font-bold text-white text-lg"
    {...props}
  >
    {children}
  </motion.button>
);

export default Button;
