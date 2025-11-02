"use client";

import { motion } from "motion/react";
import Logo from "./Logo";
import { Loader2 } from "lucide-react";

const Loading = () => {
  return (
    <div className="fixed min-h-screen w-full ">
      <div>
        <Logo>Tulos</Logo>
        <motion.div>
          <Loader2 />
          <span>Tulos en cours de chargements...</span>
        </motion.div>
      </div>
    </div>
  );
};

export default Loading;
