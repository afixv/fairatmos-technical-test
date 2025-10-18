"use client";

import React from "react";
import Image from "next/image";
import { Employee } from "@/types";
import { HobbyBadge, Pagination } from "@/components/ui";

export interface EmployeeTableProps {
  employees: Employee[];
  currentPage: number;
  onPageChange: (page: number) => void;
  totalPages: number;
}

const ITEMS_PER_PAGE = 5;

export function EmployeeTable({
  employees,
  currentPage,
  onPageChange,
  totalPages,
}: EmployeeTableProps) {
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const paginatedEmployees = employees.slice(startIndex, endIndex);
  if (employees.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-12 text-center">
        <svg
          className="mx-auto h-12 w-12 text-slate-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden="true">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
          />
        </svg>
        <h3 className="mt-2 text-lg font-medium text-slate-900">
          No Employees Found
        </h3>
        <p className="mt-1 text-sm text-slate-500">
          Add a new employee to get started.
        </p>
      </div>
    );
  }

  const parseHobbies = (hobby: string): string[] => {
    if (!hobby) return [];
    return hobby
      .split(",")
      .map((h) => h.trim())
      .filter(Boolean);
  };

  const getInitials = (name: string): string => {
    const parts = name.trim().split(" ");
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  const thClass =
    "px-6 py-3 text-left text-xs font-bold text-slate-600 uppercase tracking-wider";

  return (
    <>
      <div className="hidden md:block overflow-x-auto shadow-md rounded-lg">
        <table className="min-w-full bg-white">
          <thead className="bg-slate-100 border-b border-slate-200">
            <tr>
              <th className={thClass}>Name</th>
              <th className={thClass}>Gender</th>
              <th className={thClass}>Age</th>
              <th className={thClass}>Hobby</th>
              <th className={thClass}>Department</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {paginatedEmployees.map((employee, index) => (
              <tr
                key={employee.id || index}
                className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center space-x-3">
                    <div className="flex-shrink-0 h-10 w-10 relative">
                      {employee.photo ? (
                        <Image
                          src={employee.photo}
                          alt={employee.name}
                          width={40}
                          height={40}
                          className="rounded-full object-cover"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.style.display = "none";
                          }}
                        />
                      ) : (
                        <div className="h-10 w-10 rounded-full bg-slate-300 flex items-center justify-center text-sm font-medium text-slate-600">
                          {getInitials(employee.name)}
                        </div>
                      )}
                    </div>
                    <div className="text-sm font-medium text-slate-900 capitalize">
                      {employee.name}
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-slate-900 capitalize">
                    {employee.gender}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-slate-900">{employee.age}</div>
                </td>
                <td className="px-6 py-4">
                  <HobbyBadge hobbies={parseHobbies(employee.hobby)} />
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-slate-900 capitalize">
                    {employee.department}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="md:hidden space-y-4">
        {paginatedEmployees.map((employee, index) => (
          <div
            key={employee.id || index}
            className="bg-white rounded-lg p-4 border border-slate-200 shadow-sm">
            <div className="flex items-center space-x-4 mb-4">
              <div className="flex-shrink-0 h-16 w-16 relative">
                {employee.photo ? (
                  <Image
                    src={employee.photo}
                    alt={employee.name}
                    width={64}
                    height={64}
                    className="rounded-full object-cover"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = "none";
                    }}
                  />
                ) : (
                  <div className="h-16 w-16 rounded-full bg-slate-300 flex items-center justify-center text-lg font-medium text-slate-600">
                    {getInitials(employee.name)}
                  </div>
                )}
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-slate-900 capitalize">
                  {employee.name}
                </h3>
                <span className="text-sm text-slate-600 capitalize">
                  {employee.department}
                </span>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm font-medium text-slate-600">
                  Gender:
                </span>
                <span className="text-sm text-slate-900 capitalize">
                  {employee.gender}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm font-medium text-slate-600">Age:</span>
                <span className="text-sm text-slate-900">{employee.age}</span>
              </div>
              <div>
                <span className="text-sm font-medium text-slate-600 block mb-2">
                  Hobbies:
                </span>
                <HobbyBadge hobbies={parseHobbies(employee.hobby)} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={onPageChange}
      />
    </>
  );
}
