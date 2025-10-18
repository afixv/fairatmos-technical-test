"use client";

import React from "react";

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) {
  if (totalPages <= 1) {
    return null;
  }

  return (
    <div className="mt-6 flex items-center md:justify-end">
      <div className="flex gap-2">
        <button
          onClick={() => onPageChange(Math.max(1, currentPage - 1))}
          disabled={currentPage === 1}
          className="px-4 h-8 border inline-flex items-center cursor-pointer gap-1 border-slate-300 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors">
          <span className="mb-px">&laquo;</span> Previous
        </button>
        <div className="hidden md:flex items-center gap-1">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => onPageChange(page)}
              className={`h-8 aspect-square rounded-lg text-sm cursor-pointer font-medium transition-colors ${
                currentPage === page
                  ? "bg-slate-500 text-white"
                  : "border border-slate-300 text-slate-700 hover:bg-slate-50"
              }`}>
              {page}
            </button>
          ))}
        </div>
        <button
          onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
          disabled={currentPage === totalPages}
          className="px-4 h-8 border inline-flex items-center cursor-pointer gap-1 border-slate-300 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors">
          Next <span className="mb-px">&raquo;</span>
        </button>
      </div>
    </div>
  );
}
