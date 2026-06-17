import { query } from '../utils/connectDB.js';
import {
  createEmployeeTableQuery,
  createRoleQuery,
  createEmployeeQuery,
  getAllEmployeeQuery,
  deleteEmployeeQuery,
  updateEmployeeQuery,
  getEmployeeQuery
} from '../utils/sqlQuery.js';

// CRUD operations for employee

const getAllEmployee = async (req, res) => {
  try {
    // FIXED: correct schema check
    const response = await query(
      `SELECT to_regclass('public.employee_details')`
    );

    if (!response.rows[0].to_regclass) {
      await query(createRoleQuery);
      await query(createEmployeeTableQuery);
    }

    const { rows } = await query(getAllEmployeeQuery);

    return res.json(rows);

  } catch (error) {
    console.log("GET ERROR:", error.message);
    return res.status(500).json({ error: "DB error" });
  }
};
const getEmployee = async (req, res, next) => {
  try {
    const { id } = req.params;

    const data = await query(getEmployeeQuery, [id]);

    if (!data.rows.length) {
      return res.status(404).json({
        error: "Employee not found"
      });
    }

    return res.json(data.rows[0]);

  } catch (error) {
    console.log(error.message);

    return res.status(500).json({
      error: "Error fetching employee"
    });
  }
};

const deleteEmployee = async (req, res, next) => {
  try {
    const { id } = req.params;

    const data = await query(deleteEmployeeQuery, [id]);

    if (!data.rowCount) {
      return res.status(404).json({
        error: "Employee not found"
      });
    }

    return res.json({
      message: "Employee deleted successfully"
    });

  } catch (error) {
    console.log(error.message);

    return res.status(500).json({
      error: "Error deleting employee"
    });
  }
};

const updateEmployee = async (req, res, next) => {
   console.log("BODY:", req.body);
  try {
    const { id } = req.params;

    const { name, email, age, role, salary } = req.body;

    const result = await query(updateEmployeeQuery, [
      name,
      email,
      age,
      role,
      salary,
      id
    ]);

    if (result.rowCount === 0) {
      return res.status(404).json({
        error: "Employee not updated"
      });
    }

    return res.json(result.rows[0]);

  } catch (error) {
    console.log("UPDATE ERROR:", error);

    return res.status(500).json({
      error: "Error updating employee"
    });
  }
};

const createEmployee = async (req, res, next) => {
  console.log("BODY:", req.body);
  try {
    const { name, email, age, role, salary } = req.body;

    if (!name || !email || !age || !role || !salary) {
      return res.status(400).json({
        error: "All fields are required"
      });
    }

    const data = await query(createEmployeeQuery, [
      name,
      email,
      age,
      role,
      salary
    ]);

    return res.status(201).json(data.rows[0]);

  } catch (error) {
    console.log(error.message);

    return res.status(500).json({
      error: "Error creating employee"
    });
  }
};

export {
  getAllEmployee,
  getEmployee,
  deleteEmployee,
  updateEmployee,
  createEmployee
};