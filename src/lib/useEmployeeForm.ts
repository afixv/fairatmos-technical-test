import { useState, FormEvent, KeyboardEvent } from "react";
import { EmployeeFormData, FormErrors } from "@/types";

const DEPARTMENTS = [
  "IT Development",
  "Marketing",
  "Finance",
  "Human Resources",
  "Operations",
];

export function useEmployeeForm(onSubmit: (data: Omit<EmployeeFormData, "gender"> & { gender: "Male" | "Female" }) => Promise<void>) {
  const [formData, setFormData] = useState<EmployeeFormData>({
    name: "",
    gender: "",
    age: "",
    hobby: "",
    department: "",
  });

  const [hobbies, setHobbies] = useState<string[]>([]);
  const [hobbyInput, setHobbyInput] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateName = (name: string): string | undefined => {
    if (!name.trim()) return "This field is required";
    return undefined;
  };

  const validateGender = (gender: string): string | undefined => {
    if (!gender) return "This field is required";
    return undefined;
  };

  const validateAge = (age: number | string): string | undefined => {
    if (age === "" || age === null) return "This field is required";
    const ageNum = typeof age === "string" ? parseInt(age, 10) : age;
    if (isNaN(ageNum)) return "Age must be a number";
    if (ageNum < 20 || ageNum > 40) return "Age must be between 20 and 40";
    return undefined;
  };

  const validateHobbies = (hobbiesList: string[]): string | undefined => {
    if (hobbiesList.length === 0) return "Please add between 1 and 5 hobbies";
    if (hobbiesList.length > 5) return "Maximum 5 hobbies allowed";
    return undefined;
  };

  const validateDepartment = (department: string): string | undefined => {
    if (!department) return "This field is required";
    return undefined;
  };

  const handleInputChange = (
    field: keyof EmployeeFormData,
    value: string | number
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));

    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleBlur = (field: keyof EmployeeFormData) => {
    setTouched((prev) => ({ ...prev, [field]: true }));

    let error: string | undefined;
    switch (field) {
      case "name":
        error = validateName(formData.name);
        break;
      case "gender":
        error = validateGender(formData.gender);
        break;
      case "age":
        error = validateAge(formData.age);
        break;
      case "department":
        error = validateDepartment(formData.department);
        break;
    }

    if (error) {
      setErrors((prev) => ({ ...prev, [field]: error }));
    }
  };

  const handleHobbyKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && hobbyInput.trim()) {
      e.preventDefault();

      if (hobbies.length >= 5) {
        setErrors((prev) => ({ ...prev, hobby: "Maximum 5 hobbies allowed" }));
        return;
      }

      const trimmedHobby = hobbyInput.trim();
      if (hobbies.includes(trimmedHobby)) {
        setErrors((prev) => ({ ...prev, hobby: "Hobby already exists" }));
        return;
      }

      const newHobbies = [...hobbies, trimmedHobby];
      setHobbies(newHobbies);
      setHobbyInput("");

      const error = validateHobbies(newHobbies);
      setErrors((prev) => ({ ...prev, hobby: error }));
    }
  };

  const removeHobby = (index: number) => {
    const newHobbies = hobbies.filter((_, i) => i !== index);
    setHobbies(newHobbies);

    setTouched((prev) => ({ ...prev, hobby: true }));
    const error = validateHobbies(newHobbies);
    setErrors((prev) => ({ ...prev, hobby: error }));
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {
      name: validateName(formData.name),
      gender: validateGender(formData.gender),
      age: validateAge(formData.age),
      hobby: validateHobbies(hobbies),
      department: validateDepartment(formData.department),
    };

    Object.keys(newErrors).forEach((key) => {
      if (newErrors[key as keyof FormErrors] === undefined) {
        delete newErrors[key as keyof FormErrors];
      }
    });

    setErrors(newErrors);
    setTouched({
      name: true,
      gender: true,
      age: true,
      hobby: true,
      department: true,
    });

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      await onSubmit({
        name: formData.name.trim(),
        gender: formData.gender as "Male" | "Female",
        age:
          typeof formData.age === "string"
            ? parseInt(formData.age, 10)
            : formData.age,
        hobby: hobbies.join(", "),
        department: formData.department,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleHobbyInputChange = (value: string) => {
    setHobbyInput(value);
    if (errors.hobby === "Hobby already exists") {
      setErrors((prev) => ({ ...prev, hobby: undefined }));
    }
  };

  const handleHobbyBlur = () => {
    setTouched((prev) => ({ ...prev, hobby: true }));
    const error = validateHobbies(hobbies);
    setErrors((prev) => ({ ...prev, hobby: error }));
  };

  return {
    formData,
    hobbies,
    hobbyInput,
    errors,
    touched,
    isSubmitting,
    departments: DEPARTMENTS,
    handleInputChange,
    handleBlur,
    handleHobbyKeyDown,
    removeHobby,
    handleSubmit,
    handleHobbyInputChange,
    handleHobbyBlur,
  };
}