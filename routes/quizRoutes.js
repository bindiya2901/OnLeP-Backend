const router = require("express").Router();
const { submitQuiz } = require("../controllers/quizController");

router.post("/", submitQuiz);

module.exports = router;
