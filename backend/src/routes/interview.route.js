const express = require("express");
const authMiddleware = require("../middlewares/auth.middleware");
const interviewController = require("../controllers/interview.controller");
const upload = require("../middlewares/file.middleware");

const router = express.Router();

/**
 * @router POST /api/interview
 * @description generate a new interview report on the basis of user self description, resume pdf and job description
 * @access private
 */
router.post("/", authMiddleware, upload.single("resume"), interviewController.generateInterviewController)

/**
 * @router GET /api/interview/report/:interviewId
 * @description get interview report by interviewId
 * @access private
 */
router.get("/report/:interviewId", authMiddleware, interviewController.getInterviewReportByInterviewId)

/**
 * @router GET /api/interview/reports
 * @description get all interview reports of a user
 * @access private
 */
router.get("/", authMiddleware, interviewController.getAllInterviewReport)

/**
 * @router POST /api/interview/resume/pdf
 * @description generate resume for specific job
 * @access private
 */
router.post("/resume/pdf/:interviewId", authMiddleware, interviewController.generateResumePdfController)

module.exports = router;