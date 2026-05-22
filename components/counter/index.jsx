"use client";
import { useState, useEffect } from "react";

function getTimeLeft(datetime) {
  const diff = new Date(datetime) - new Date();
  if (diff <= 0) return { expired: true };

  return {
    expired: false,
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

const pad = (n) => String(n).padStart(2, "0");

export default function Counter({ datetime }) {
  const [timeLeft, setTimeLeft] = useState(null);

  useEffect(() => {
    setTimeLeft(getTimeLeft(datetime));
    const timer = setInterval(() => setTimeLeft(getTimeLeft(datetime)), 1000);
    return () => clearInterval(timer);
  }, [datetime]);

  if (timeLeft === null) return null;

  if (timeLeft.expired) {
    return (
      <span className="flex items-center mt-2 gap-2">
        <span className="text-sm font-semibold text-red-500">Event has started!</span>
      </span>
    );
  }

  return (
    <span className="flex items-center mt-2 gap-2 flex-wrap">
      <span className="text-sm font-bold text-default-700">Time Left:</span>
      <span className="text-sm font-extrabold text-primary">
        {timeLeft.days}d {pad(timeLeft.hours)}h {pad(timeLeft.minutes)}m {pad(timeLeft.seconds)}s
      </span>
    </span>
  );
}
