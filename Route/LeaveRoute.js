const express = require("express");

const router = express.Router();

const Leave = require("../Controller/LeaveController");

const Auth = require("../Auth/Auth");
const role = require("../Auth/Role");

router.post(
  "/",
  Auth,
  role("Employee", "Admin"),
  Leave.createLeave
);

router.get(
  "/",
  Auth,
  Leave.getLeaves
);

router.get(
  "/:id",
  Auth,
  Leave.getLeave
);

router.put(
  "/:id",
  Auth,
  role("Admin"),
  Leave.updateLeave
);

router.delete(
  "/:id",
  Auth,
  role("Admin"),
  Leave.deleteLeave
);

module.exports = router;