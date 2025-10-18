"use client";

import React, { useState, useEffect } from "react";
import toast, { Toaster } from "react-hot-toast";
import { fetchEmployees, addEmployee } from "@/lib/api";
import { Employee, EmployeeFormData } from "@/types";
import { Button, Modal, SkeletonLoader } from "@/components/ui";
import { EmployeeTable, AddEmployeeForm } from "@/components/feature";

export default function Home() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    loadEmployees();
  }, []);

  const loadEmployees = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await fetchEmployees();
      setEmployees(data);
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Failed to load employees";
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddEmployee = async (
    data: Omit<EmployeeFormData, "gender"> & { gender: "Male" | "Female" }
  ) => {
    try {
      await addEmployee({
        name: data.name,
        gender: data.gender,
        age: typeof data.age === "string" ? parseInt(data.age, 10) : data.age,
        hobby: data.hobby,
        department: data.department,
      });

      toast.success("Employee added successfully!");
      setIsModalOpen(false);
      await loadEmployees();
      setCurrentPage(1);
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Failed to add employee";
      toast.error(errorMessage);
      throw err;
    }
  };

  const ITEMS_PER_PAGE = 5;
  const totalPages = Math.ceil(employees.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE + 1;
  const endIndex = Math.min(currentPage * ITEMS_PER_PAGE, employees.length);

  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: "#fff",
            color: "#363636",
          },
          success: {
            iconTheme: {
              primary: "#10b981",
              secondary: "#fff",
            },
          },
          error: {
            iconTheme: {
              primary: "#ef4444",
              secondary: "#fff",
            },
          },
        }}
      />

      <div className="min-h-screen bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row md:justify-between gap-4 md:items-center mb-2">
            <div>
              <h1 className="text-3xl font-bold text-slate-900 mb-2">
                Employee Managements
              </h1>
              <p className="text-slate-600">
                Current roster of all active personnel and teams.
              </p>
            </div>

            <Button
              onClick={() => setIsModalOpen(true)}
              variant="primary"
              className="!py-2 text-sm">
              Add New Employee
            </Button>
          </div>

          <hr className=" border-slate-200 h-1 w-full hidden md:block" />

          <p className="text-sm text-slate-600 my-4">
            {!isLoading && (
              <>
                Displaying{" "}
                <span className="font-semibold">
                  {startIndex}-{endIndex}
                </span>{" "}
                of <span className="font-semibold">{employees.length}</span>{" "}
                Employees
              </>
            )}
          </p>

          {isLoading && <SkeletonLoader />}

          {error && !isLoading && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <p className="text-red-800">{error}</p>
              <Button
                onClick={loadEmployees}
                variant="primary"
                className="mt-4">
                Retry
              </Button>
            </div>
          )}

          {!isLoading && !error && (
            <EmployeeTable
              employees={employees}
              currentPage={currentPage}
              onPageChange={setCurrentPage}
              totalPages={totalPages}
            />
          )}

          <Modal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            title="Add New Employee">
            <AddEmployeeForm
              onSubmit={handleAddEmployee}
              onCancel={() => setIsModalOpen(false)}
            />
          </Modal>
        </div>
      </div>
    </>
  );
}
