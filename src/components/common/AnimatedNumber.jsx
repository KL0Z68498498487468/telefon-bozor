import { useState, useEffect } from "react";

export default function AnimatedNumber({ value, prefix = "", suffix = "", duration = 1.5 }) {
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    let start = 0;
    const step = value / (duration * 60);
    const timer = setInterval(() => {
      start += step;
      if (start >= value) { setDisplay(value); clearInterval(timer); }
      else setDisplay(Math.floor(start));
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [value]);
  return <span>{prefix}{typeof value === "number" && value > 1000 ? new Intl.NumberFormat("uz-UZ").format(display) : display}{suffix}</span>;
}