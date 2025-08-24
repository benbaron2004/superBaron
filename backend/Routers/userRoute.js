const express = require("express");
const router = express.Router();
const userService = require("../Services/userService");

router.post("/login", userService.checkIfThereIsUser);

router.post("/register", userService.resgisterNewUser);

router.get("/getUserByEmail", userService.getUserByEmail);

router.post("/insertNewValue", userService.insertNewValue);

module.exports = router;
