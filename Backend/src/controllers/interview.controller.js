const { generateInterviewReport, generateResumePdf } = require("../services/ai.service")
const {
    createInterviewReport,
    findInterviewReportByIdAndUser,
    findAllInterviewReportsByUser,
} = require("../models/interviewReport.model")

async function extractTextFromPdf(buffer) {
    const { extractText } = await import("unpdf")
    const { text } = await extractText(new Uint8Array(buffer), { mergePages: true })
    return text || ""
}

/**
 * @description Controller to generate interview report based on user self description, resume and job description.
 */
async function generateInterViewReportController(req, res) {
    const { selfDescription = "", jobDescription = "" } = req.body || {}

    if (!jobDescription.trim()) {
        return res.status(400).json({
            message: "Job description is required."
        })
    }

    if (!req.file && !selfDescription.trim()) {
        return res.status(400).json({
            message: "Either a resume PDF or a self description is required."
        })
    }

    let resumeText = ""
    if (req.file) {
        resumeText = await extractTextFromPdf(req.file.buffer)
    }

    const interViewReportByAi = await generateInterviewReport({
        resume: resumeText,
        selfDescription,
        jobDescription
    })

    const interviewReport = await createInterviewReport({
        user: req.user.id,
        resume: resumeText,
        selfDescription,
        jobDescription,
        ...interViewReportByAi
    })

    res.status(201).json({
        message: "Interview report generated successfully.",
        interviewReport
    })
}

/**
 * @description Controller to get interview report by interviewId.
 */
async function getInterviewReportByIdController(req, res) {
    const { interviewId } = req.params

    const interviewReport = await findInterviewReportByIdAndUser(interviewId, req.user.id)

    if (!interviewReport) {
        return res.status(404).json({
            message: "Interview report not found."
        })
    }

    res.status(200).json({
        message: "Interview report fetched successfully.",
        interviewReport
    })
}

/**
 * @description Controller to get all interview reports of logged in user.
 */
async function getAllInterviewReportsController(req, res) {
    const interviewReports = await findAllInterviewReportsByUser(req.user.id)

    res.status(200).json({
        message: "Interview reports fetched successfully.",
        interviewReports
    })
}

/**
 * @description Controller to generate resume PDF based on user self description, resume and job description.
 */
async function generateResumePdfController(req, res) {
    const { interviewReportId } = req.params

    const interviewReport = await findInterviewReportByIdAndUser(interviewReportId, req.user.id)

    if (!interviewReport) {
        return res.status(404).json({
            message: "Interview report not found."
        })
    }

    const { resume, jobDescription, selfDescription } = interviewReport

    const pdfBuffer = await generateResumePdf({ resume, jobDescription, selfDescription })

    res.set({
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename=resume_${interviewReportId}.pdf`
    })

    res.send(pdfBuffer)
}

module.exports = {
    generateInterViewReportController,
    getInterviewReportByIdController,
    getAllInterviewReportsController,
    generateResumePdfController
}
