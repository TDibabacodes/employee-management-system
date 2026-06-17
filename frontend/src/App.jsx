import React from 'react';
import EmployeeTable from './Components/EmployeeTable';
import EmployeeModal from './Components/EmployeeModal';
import { useQuery } from '@tanstack/react-query';
import { Toaster } from "react-hot-toast";

export const backendUrl = 'http://localhost:4000/api/employee';

const App = () => {

  async function fetchEmployeeDetails() {
    console.log("API CALL STARTED");

    const res = await fetch(backendUrl);

    console.log("STATUS:", res.status);

    const data = await res.json();

    console.log("RESPONSE:", data);

    if (!res.ok) {
      throw new Error(data.error || "Failed to fetch employees");
    }

    return data;
  }

  const {
    isPending,
    isError,
    data,
    error
  } = useQuery({
    queryKey: ["employeeDetails"],
    queryFn: fetchEmployeeDetails,
    retry: 1
  });

  console.log({ isPending, isError, data, error });

  if (isPending) return <div>Loading...</div>;

  if (isError) return <div>{error.message}</div>;

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <div className="max-w-7x1 mx-auto space-y-8">
        <div className="flex items-center justify-between">
      <Toaster />

      <h1 className="text-2x1 font-semibold justify-between">Employee Management System</h1>

      <EmployeeModal type="add">
        <button className='px-5 py-2 rounded-x1 bg-gray-100 text-gray-700 shadow-[4px_4px_8px_#c5c5c5,-4px_-4px_8px_#fff]'>
          Add Employee
        </button>
      </EmployeeModal>
</div>
      <EmployeeTable data={data} />
    </div>
    </div>
  );
};

export default App;