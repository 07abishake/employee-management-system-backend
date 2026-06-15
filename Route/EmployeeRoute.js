const express = require("express");

const router = express.Router();

const Employee = require("../Controller/EmployeeController");

const Auth = require("../Auth/Auth");
const role = require("../Auth/Role");

router.post(
  "/",
  Auth,
  role("Admin"),
  Employee.createEmployee
);

router.get('/getUserInfo', Auth, Employee.getUserInfo)

router.get(
  "/",
  Auth,
  Employee.getEmployees
);

router.get(
  "/:id",
  Auth,
  Employee.getEmployee
);

router.put(
  "/:id",
  Auth,
  role("Admin"),
  Employee.UpdateEmployee
);

router.delete(
  "/:id",
  Auth,
  role("Admin"),
  Employee.deleteEmployee
);

module.exports = router;