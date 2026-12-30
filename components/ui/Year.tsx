"use client";

import { useEffect, useState } from "react";

export function Year() {
  const [year, setYear] = useState<number>(2026);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read current year after mount to avoid prerender/current-time lint in client render
    setYear(new Date().getFullYear());
  }, []);
  return <>{year}</>;
}
