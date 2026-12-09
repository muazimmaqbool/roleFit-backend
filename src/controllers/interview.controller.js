const interviewReportModel=require("../models/interviewReport.model")
const pdfParse=require("pdf-parse")
const generateInterviewReport=require("../../src/services/ai.service")

/**
 * @name generateInterviewReportController
 * @description Controller to generate interview report based on user self description, resume and job description.
 * @access private
 */
async function generateInterviewReportController(req,res){

    //getting resume content using 'pdf-parse' package
    const resumeContent = await (new pdfParse.PDFParse(Uint8Array.from(req.file.buffer))).getText()
    const{selfDescription,jobDescription}=req.body;

    const interviewReportByAi=await generateInterviewReport({
        resume:resumeContent,
        selfDescription,
        jobDescription,
    })

     const interviewReport = await interviewReportModel.create({
        user: req.user.userId, //by authUser middleware
        resume: resumeContent,
        selfDescription,
        jobDescription,
        ...interviewReportByAi
    })

    res.status(201).json({
        message: "Interview report generated successfully.",
        interviewReport
    })

}
module.exports={generateInterviewReportController}