import React, { useState } from "react";
import { backendUrl } from "../App";
import { queryClient } from "../utilis/queryClients.js";
import { useMutation } from "@tanstack/react-query";
import { toast } from "react-hot-toast";

const EmployeeModal = ({ children, type = "add", data }) => {
  const [open, setOpen] = useState(false);

  const emptyForm = {
    name: "",
    email: "",
    age: "",
    role: "",
    salary: "",
  };

  const [info, setInfo] = useState(
    type === "add" ? emptyForm : data || emptyForm
  );

  const handleChanges = (e) => {
    const { name, value } = e.target;

    setInfo((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ADD EMPLOYEE
  const addMutation = useMutation({
    mutationFn: async (payload) => {
      console.log("PAYLOAD SENT:", payload);

      const res = await fetch(backendUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await res.json();

      console.log("SERVER RESPONSE:", result);

      if (!res.ok) {
        throw new Error(result.error);
      }

      return result;
    },

    onSuccess: () => {
      toast.success("Employee Added Successfully");

      setOpen(false);

      setInfo(emptyForm);

      queryClient.invalidateQueries({
        queryKey: ["employeeDetails"],
      });
    },

    onError: (error) => {
      console.log(error);
      toast.error(error.message);
    },
  });

  // UPDATE EMPLOYEE
  const updateMutation = useMutation({
    mutationFn: async (payload) => {
      const res = await fetch(`${backendUrl}/${data.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.error);
      }

      return result;
    },

    onSuccess: () => {
      toast.success("Employee Updated Successfully");

      setOpen(false);

      queryClient.invalidateQueries({
        queryKey: ["employeeDetails"],
      });
    },

    onError: (error) => {
      console.log(error);
      toast.error(error.message);
    },
  });

  const handleFormSubmission = () => {
    console.log("FORM DATA:", info);

    const required = [
      "name",
      "email",
      "age",
      "role",
      "salary",
    ];

    for (const field of required) {
      if (!info[field]) {
        return toast.error("Please fill all fields");
      }
    }

    if (type === "add") {
      addMutation.mutate(info);
    } else {
      updateMutation.mutate(info);
    }
  };

  return (
    <div>
      {/* OPEN MODAL BUTTON */}
      <div
        className="inline-block cursor-pointer"
        onClick={() => setOpen(true)}
      >
        {children}
      </div>

      {/* MODAL */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 flex justify-center items-center z-50"
          onClick={() => setOpen(false)}
        >
          <div
            className="bg-white p-6 rounded-lg w-[400px]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">
                {type === "add"
                  ? "Add Employee"
                  : "Update Employee"}
              </h2>

              <button
                onClick={() => setOpen(false)}
                className="text-red-500"
              >
                X
              </button>
            </div>

            <div className="flex flex-col gap-3">
              <input
                type="text"
                name="name"
                placeholder="Name"
                value={info.name}
                onChange={handleChanges}
                className="border p-2 rounded"
              />

              <input
                type="email"
                name="email"
                placeholder="Email"
                value={info.email}
                onChange={handleChanges}
                className="border p-2 rounded"
              />

              <input
                type="number"
                name="age"
                placeholder="Age"
                value={info.age}
                onChange={handleChanges}
                className="border p-2 rounded"
              />

              <select
                name="role"
                value={info.role}
                onChange={handleChanges}
                className="border p-2 rounded"
              >
                <option value="">Select Role</option>
                <option value="Developer">Developer</option>
                <option value="DevOps">DevOps</option>
                <option value="Cloud">Cloud</option>
                <option value="Pharmacist">Pharmacist</option>
                <option value="Dentist">Dentist</option>
              </select>

              <input
                type="number"
                name="salary"
                placeholder="Salary"
                value={info.salary}
                onChange={handleChanges}
                className="border p-2 rounded"
              />
            </div>

            <div className="flex justify-end gap-2 mt-4">
              <button
                onClick={() => setOpen(false)}
                className="px-4 py-2 bg-gray-300 rounded"
              >
                Cancel
              </button>

              <button
                onClick={handleFormSubmission}
                className="px-4 py-2 bg-blue-500 text-white rounded"
              >
                {type === "add" ? "Add" : "Update"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EmployeeModal;