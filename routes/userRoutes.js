const router = require("express").Router();
const { getUserByEmail, createUser } = require("../controllers/userController");

router.post("/register", createUser);
router.get("/:email", getUserByEmail);

module.exports = router;
