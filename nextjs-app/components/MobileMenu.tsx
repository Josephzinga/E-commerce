"use client";
import { AlignLeft } from "lucide-react";
import React, { useState } from "react";
import Sidebar from "./Sidebar";
import { Button } from "./ui/button";

const MobileMenu = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  return (
    <>
      <Button
        className="hover:text-muted-foreground hoverEffect md:hidden"
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
        <AlignLeft />
      </Button>
      <div className="md:hidden ">
        <Sidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
        />
      </div>
    </>
  );
};

export default MobileMenu;
