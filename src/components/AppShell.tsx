"use client";

import { useState, useEffect } from "react";
import Loader from "./Layout/Loader";
import Cursor from "./Layout/Cursor";
import Navbar from "./Layout/Navbar";
import SmoothScrollProvider from "./Providers/SmoothScrollProvider";

export default function AppShell({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <SmoothScrollProvider>
      {loading && <Loader onComplete={() => setLoading(false)} />}
      <div className={`transition-opacity duration-1000 ${loading ? "opacity-0" : "opacity-100"}`}>
        {mounted && <Cursor />}
        <Navbar />
        <main>{children}</main>
      </div>
    </SmoothScrollProvider>
  );
}
