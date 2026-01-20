const Lesson = require("../models/Lesson");

exports.getLessons = async (req, res) => {
  const lessons = await Lesson.find();
  res.json(lessons);
};

exports.addLesson = async (req, res) => {
  const lesson = await Lesson.create(req.body);
  res.json(lesson);
};
