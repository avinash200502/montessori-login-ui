import React from "react";
import { motion } from "framer-motion";

const variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
};

const AnimatedContainer = ({ children }) => (
  <motion.div
    className="bg-darkBg rounded-2xl p-8 shadow-lg w-full max-w-sm"
    initial="hidden"
    animate="visible"
    variants={variants}
  >
    {children}
  </motion.div>
);

export default AnimatedContainer;
