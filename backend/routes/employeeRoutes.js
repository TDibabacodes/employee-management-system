import express from "express";

import {
  getAllEmployee,
  getEmployee,
  createEmployee,
  updateEmployee,
  deleteEmployee
} from "../controllers/employeeController.js";

const router = express.Router();

router.post("/", createEmployee); // create a new employee
router.get("/",getAllEmployee); // get all employees
router.put("/:id", updateEmployee); // update a specific employee
router.delete("/:id", deleteEmployee); // delete a specific employee
router.get("/:id", getEmployee); // get a specific employee

export default router;
