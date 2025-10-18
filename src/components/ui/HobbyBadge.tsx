import React from "react";

export interface HobbyBadgeProps {
  hobbies: string[];
}

export function HobbyBadge({ hobbies }: HobbyBadgeProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {hobbies.map((hobby, idx) => (
        <span
          key={idx}
          className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-600 capitalize"
        >
          {hobby}
        </span>
      ))}
    </div>
  );
}
