import React, { useMemo, useState } from "react";
import DataTable from "react-data-table-component";
import { MdEdit, MdDelete } from "react-icons/md";
import EmployeeModal from "./EmployeeModal";
import { useMutation } from "@tanstack/react-query";
import { backendUrl } from "../App";
import { toast } from "react-hot-toast";
import { queryClient } from "../utilis/queryClients";

const EmployeeTable = ({ data }) => {
  const [search, setSearch] = useState("");

  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      const response = await fetch(`${backendUrl}/${id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to delete employee");
      }

      return result;
    },

    onSuccess: () => {
      toast.success("Employee deleted successfully");

      queryClient.invalidateQueries({
        queryKey: ["employeeDetails"],
      });
    },

    onError: (error) => {
      toast.error(error.message);
    },
  });

  const filteredData = useMemo(() => {
    return data.filter((employee) =>
      Object.values(employee)
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [data, search]);

  const columns = [
    {
      name: "ID",
      selector: (row) => row.id,
      sortable: true,
      width: "90px",
    },
    {
      name: "Name",
      selector: (row) => row.name,
      sortable: true,
    },
    {
      name: "Email",
      selector: (row) => row.email,
      sortable: true,
    },
    {
      name: "Age",
      selector: (row) => row.age,
      sortable: true,
      width: "100px",
    },
    {
      name: "Role",
      selector: (row) => row.role,
      sortable: true,
    },
    {
      name: "Salary",
      selector: (row) => `R ${row.salary}`,
      sortable: true,
    },
    {
      name: "Actions",
      cell: (row) => (
        <div className="flex gap-2">
          <EmployeeModal type="update" data={row}>
            <button className="p-2 rounded-lg bg-blue-100 hover:bg-blue-200">
              <MdEdit />
            </button>
          </EmployeeModal>

          <button
            onClick={() => deleteMutation.mutate(row.id)}
            className="p-2 rounded-lg bg-red-100 hover:bg-red-200"
          >
            <MdDelete />
          </button>
        </div>
      ),
    },
  ];

  const customStyles = {
    headRow: {
      style: {
        backgroundColor: "#f3f4f6",
        fontWeight: "bold",
        fontSize: "14px",
      },
    },
    rows: {
      style: {
        minHeight: "60px",
        fontSize: "14px",
      },
      highlightOnHoverStyle: {
        backgroundColor: "#f9fafb",
        cursor: "pointer",
      },
    },
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-5">

      {/* Search Box */}
      <div className="mb-4 flex justify-end">
        <input
          type="text"
          placeholder="Search employees..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border rounded-lg px-4 py-2 w-72"
        />
      </div>

      <DataTable
        columns={columns}
        data={filteredData}
        pagination
        paginationPerPage={10}
        paginationRowsPerPageOptions={[10, 20, 30, 50]}
        highlightOnHover
        striped
        responsive
        fixedHeader
        fixedHeaderScrollHeight="500px"
        customStyles={customStyles}
      />
    </div>
  );
};

export default EmployeeTable;