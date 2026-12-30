const { query, generateId, isValidUuid } = require("../config/database")

function mapReport(row) {
    if (!row) return null
    return {
        _id: row.id,
        id: row.id,
        user: row.user_id,
        title: row.title,
        jobDescription: row.job_description,
        resume: row.resume,
        selfDescription: row.self_description,
        matchScore: row.match_score,
        technicalQuestions: row.technical_questions || [],
        behavioralQuestions: row.behavioral_questions || [],
        skillGaps: row.skill_gaps || [],
        preparationPlan: row.preparation_plan || [],
        createdAt: row.created_at,
        updatedAt: row.updated_at,
    }
}

async function createInterviewReport({
    user,
    title,
    jobDescription,
    resume = "",
    selfDescription = "",
    matchScore = 0,
    technicalQuestions = [],
    behavioralQuestions = [],
    skillGaps = [],
    preparationPlan = [],
}) {
    const id = generateId()
    const normalizedScore = Math.max(0, Math.min(100, Math.round(Number(matchScore) || 0)))
    const result = await query(
        `INSERT INTO interview_reports (
            id, user_id, title, job_description, resume, self_description,
            match_score, technical_questions, behavioral_questions, skill_gaps, preparation_plan
         )
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8::jsonb, $9::jsonb, $10::jsonb, $11::jsonb)
         RETURNING *`,
        [
            id,
            user,
            title || "Untitled Position",
            jobDescription,
            resume,
            selfDescription,
            normalizedScore,
            JSON.stringify(technicalQuestions),
            JSON.stringify(behavioralQuestions),
            JSON.stringify(skillGaps),
            JSON.stringify(preparationPlan),
        ]
    )
    return mapReport(result.rows[0])
}

async function findInterviewReportByIdAndUser(id, userId) {
    if (!isValidUuid(id) || !isValidUuid(userId)) {
        return null
    }
    const result = await query(
        "SELECT * FROM interview_reports WHERE id = $1 AND user_id = $2 LIMIT 1",
        [id, userId]
    )
    return mapReport(result.rows[0])
}

async function findAllInterviewReportsByUser(userId) {
    if (!isValidUuid(userId)) {
        return []
    }
    const result = await query(
        `SELECT id, user_id, title, match_score, created_at, updated_at
         FROM interview_reports
         WHERE user_id = $1
         ORDER BY created_at DESC`,
        [userId]
    )
    return result.rows.map((row) => ({
        _id: row.id,
        id: row.id,
        user: row.user_id,
        title: row.title,
        matchScore: row.match_score,
        createdAt: row.created_at,
        updatedAt: row.updated_at,
    }))
}

module.exports = {
    createInterviewReport,
    findInterviewReportByIdAndUser,
    findAllInterviewReportsByUser,
}
