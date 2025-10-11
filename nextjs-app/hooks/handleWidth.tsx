"use client";
import { useEffect, useState } from "react";

export const HandleWith = () => {
  const [width, setWidth] = useState(window.innerWidth);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleWidth = () => {
      if (width <= 768) {
        setIsMobile(true);
      }
      return width;
    };

    window.addEventListener("resize", handleWidth);

    return () => {
      window.removeEventListener("resize", handleWidth);
    };
  }, [width]);

  return width;
};
