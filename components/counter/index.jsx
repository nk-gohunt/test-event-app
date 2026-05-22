"use client";
import { useState } from "react";
import { Card } from "@heroui/react";

export default function Counter() {
  const [count, setCount] = useState("12:25:45");

  return (
    <span className="flex items-center mt-2 gap-2">
      <span className="text-xl font-bold text-default-700">Time Left: </span>
      {/* Current Count Display */}
      <span className="text-2xl font-extrabold text-primary">
        {count}
      </span>
    </span>
  );
}
