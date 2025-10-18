"use client";

import React from "react";
import { Button, Input } from "@/components/ui";
import { useEmployeeForm } from "@/lib/useEmployeeForm";
import { EmployeeFormData } from "@/types";

export interface AddEmployeeFormProps {
  onSubmit: (
    data: Omit<EmployeeFormData, "gender"> & { gender: "Male" | "Female" }
  ) => Promise<void>;
  onCancel: () => void;
}

export function AddEmployeeForm({ onSubmit, onCancel }: AddEmployeeFormProps) {
  const {
    formData,
    hobbies,
    hobbyInput,
    errors,
    touched,
    isSubmitting,
    departments,
    handleInputChange,
    handleBlur,
    handleHobbyKeyDown,
    removeHobby,
    handleSubmit,
    handleHobbyInputChange,
    handleHobbyBlur,
  } = useEmployeeForm(onSubmit);

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="Full Name"
        placeholder="Example: Kira Takada"
        value={formData.name}
        onChange={(e) => handleInputChange("name", e.target.value)}
        onBlur={() => handleBlur("name")}
        error={touched.name ? errors.name : undefined}
        required
      />

      <div className="mb-4">
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Gender
          <span className="text-red-500 ml-1">*</span>
        </label>
        <div className="flex space-x-6">
          <label className="inline-flex items-center cursor-pointer">
            <input
              type="radio"
              name="gender"
              value="Male"
              checked={formData.gender === "Male"}
              onChange={(e) => handleInputChange("gender", e.target.value)}
              onBlur={() => handleBlur("gender")}
              className="h-4 w-4 text-green-600 focus:ring-green-500 border-slate-300"
            />
            <span className="ml-2 text-sm text-slate-700">Male</span>
          </label>
          <label className="inline-flex items-center cursor-pointer">
            <input
              type="radio"
              name="gender"
              value="Female"
              checked={formData.gender === "Female"}
              onChange={(e) => handleInputChange("gender", e.target.value)}
              onBlur={() => handleBlur("gender")}
              className="h-4 w-4 text-green-600 focus:ring-green-500 border-slate-300"
            />
            <span className="ml-2 text-sm text-slate-700">Female</span>
          </label>
        </div>
        {touched.gender && errors.gender && (
          <p className="mt-1 text-sm text-red-600">{errors.gender}</p>
        )}
      </div>

      <Input
        label="Age (Years)"
        type="number"
        placeholder="Example: 32"
        value={formData.age}
        onChange={(e) => handleInputChange("age", e.target.value)}
        onBlur={() => handleBlur("age")}
        error={touched.age ? errors.age : undefined}
        required
        min={20}
        max={40}
      />

      <div className="mb-4">
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Hobby
          <span className="text-red-500 ml-1">*</span>
        </label>
        <div className="border border-slate-300 rounded-md px-3 py-2 focus-within:ring-2 focus-within:ring-green-500 focus-within:border-transparent transition-colors">
          <div className="space-y-2">
            {hobbies.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {hobbies.map((hobby, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-slate-500 text-white">
                    {hobby}
                    <button
                      type="button"
                      onClick={() => removeHobby(index)}
                      className="ml-2 text-white hover:text-slate-100 focus:outline-none"
                      aria-label={`Remove ${hobby}`}>
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}
            {hobbies.length < 5 && (
              <input
                type="text"
                placeholder="Type interest and press Enter..."
                value={hobbyInput}
                onChange={(e) => handleHobbyInputChange(e.target.value)}
                onKeyDown={handleHobbyKeyDown}
                onBlur={handleHobbyBlur}
                className="w-full border-0 focus:outline-none focus:ring-0 p-0"
              />
            )}
          </div>
        </div>
        {touched.hobby && errors.hobby && (
          <p className="mt-1 text-sm text-red-600">{errors.hobby}</p>
        )}
        <p className="mt-1 text-xs text-slate-500">
          {hobbies.length}/5 hobbies added
        </p>
      </div>

      <div className="mb-4">
        <label
          htmlFor="department"
          className="block text-sm font-medium text-slate-700 mb-2">
          Department
          <span className="text-red-500 ml-1">*</span>
        </label>
        <select
          id="department"
          value={formData.department}
          onChange={(e) => handleInputChange("department", e.target.value)}
          onBlur={() => handleBlur("department")}
          className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors ${
            touched.department && errors.department
              ? "border-red-500"
              : "border-slate-300"
          }`}>
          <option value="">-- Select Department --</option>
          {departments.map((dept) => (
            <option key={dept} value={dept}>
              {dept}
            </option>
          ))}
        </select>
        {touched.department && errors.department && (
          <p className="mt-1 text-sm text-red-600">{errors.department}</p>
        )}
      </div>

      <div className="flex flex-col md:flex-row gap-2 pt-4">
        <Button
          type="button"
          variant="tertiary"
          onClick={onCancel}
          disabled={isSubmitting}
          className="flex-1">
          CANCEL
        </Button>
        <Button
          type="submit"
          variant="secondary"
          loading={isSubmitting}
          disabled={isSubmitting}
          className="flex-1">
          SAVE
        </Button>
      </div>
    </form>
  );
}
