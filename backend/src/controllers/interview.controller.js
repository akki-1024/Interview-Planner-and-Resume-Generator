const { PDFParse } = require("pdf-parse");
const {generateInterviewReport, generateResumePdf} = require("../services/ai.service");
const interviewReportModel = require("../models/interviewReport.model");

const generateInterviewController = async (req, res) => {
    const resumeContent = await (new PDFParse(Uint8Array.from(req.file.buffer))).getText();

    const { selfDescription, jobDescription } = req.body;

    const interviewReportByAI = await generateInterviewReport({ resume: resumeContent.text, selfDescription, jobDescription });

    const interviewReport = await interviewReportModel.create({
        user: req.user.id,
        resume: resumeContent.text,
        selfDescription,
        jobDescription,
        ...interviewReportByAI
    });

    res.status(201).json({
        message: "Interview Report generated successfully",
        interviewReport
    });

}

const getInterviewReportByInterviewId = async (req, res) => {

    const {interviewId} = req.params;

    const interviewReport = await interviewReportModel.findOne({_id: interviewId, user: req.user.id});

    if(!interviewReport){
        return res.status(404).json({
            message: "Interview report not found"
        });
    }

    res.status(200).json({
        message: "Interview report fetched successfully",
        interviewReport
    });
}

const getAllInterviewReport = async (req, res) => {

    const interviewReports = await interviewReportModel
        .find({ user: req.user.id })
        .sort({ createdAt: -1 })
        .select("-resume -jobDescription -selfDescription -matchScore -technicalQuestions -behavioralQuestions -skillGaps -preparationPlan");

    res.status(200).json({
        message: "Interview reports fetched successfully",
        interviewReports
    });
}

const generateResumePdfController = async (req, res) => {

    const {interviewId} = req.params;

    const interviewReport = await interviewReportModel.findById(interviewId);
    console.log("interviewReport", interviewReport)
    if(!interviewReport){
        return res.status(404).json({
            message: "Interview report not found"
        });
    }

    const {resume, jobDescription, selfDescription} = interviewReport;

    // const pdfBuffer = await generateResumePdf({resume, jobDescription, selfDescription});

    res.set({
        "Content-Type": "application/pdf",
        "Content-Description": `attachment; filename=resume_${interviewId}.pdf`
    });

    res.send("pdfBuffer");

}

module.exports = { generateInterviewController, getInterviewReportByInterviewId, getAllInterviewReport, generateResumePdfController };