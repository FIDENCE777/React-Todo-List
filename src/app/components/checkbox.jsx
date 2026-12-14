"use client";
import { useState } from "react";

export const CursedCheckbox = ({ checkTodo, id }) => {
  const [checked, setChecked] = useState(false);

  return (
    <label className="flex items-center gap-3 cursor-pointer">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => {
          setChecked(e.target.checked);
          checkTodo(id, e.target.checked);
        }}
        className="peer hidden"
      />

      <div
        className={`
        w-8 h-8 rounded-2xl border-2
        flex items-center justify-center
        transition-all duration-300
        ${
          checked
            ? "bg-green-400 border-white  scale-110"
            : "bg-[#100b1c] border-white hover:border-green-400 "
        }
      `}
      >
        {checked && (
          <svg
            className="w-5 h-5 text-white animate-pulse"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
          >
            <path d="M5 12l4 4L19 6" />
          </svg>
        )}
      </div>
    </label>
  );
};
