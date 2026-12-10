const interviewReportModel = require("../models/interviewReport.model");
const pdfParse = require("pdf-parse");
const {generateInterviewReport,generateResumePdf} = require("../../src/services/ai.service");

/**
 * @name generateInterviewReportController
 * @description Controller to generate interview report based on user self description, resume and job description.
 * @access private
 */
async function generateInterviewReportController(req, res) {
  //getting resume content using 'pdf-parse' package
  // Convert the uploaded file's Node Buffer into a Uint8Array, instantiate pdfParse.PDFParse,
  // and asynchronously extract the text content from the resume PDF.
  const resumeContent = await new pdfParse.PDFParse(
    Uint8Array.from(req.file.buffer),
  ).getText();
  const { selfDescription, jobDescription } = req.body;

  const interviewReportByAi = await generateInterviewReport({
    resume: resumeContent.text,
    selfDescription,
    jobDescription,
  });

  const interviewReport = await interviewReportModel.create({
    user: req.user.userId, //by authUser middleware
    resume: resumeContent.text,
    selfDescription,
    jobDescription,
    ...interviewReportByAi,
  });

  res.status(201).json({
    message: "Interview report generated successfully.",
    interviewReport,
  });
}

/**
 * @name getInterviewReportByIdController
 * @description Controller to get interview report by interviewId.
 * @access private
 */
async function getInterviewReportByIdController(req, res) {
  const { interviewId } = req.params;

  const interviewReport = await interviewReportModel.findOne({
    _id: interviewId,
    user: req.user.userId,
  });

  if (!interviewReport) {
    return res.status(404).json({
      message: "Interview report not found.",
    });
  }

  res.status(200).json({
    message: "Interview report fetched successfully.",
    interviewReport,
  });
}

/**
 * @name getAllInterviewReportsController
 * @description Controller to get all interview reports of logged in user.
 * @access private
 */
async function getAllInterviewReportsController(req, res) {
  const interviewReports = await interviewReportModel
    .find({ user: req.user.userId })
    .sort({ createdAt: -1 })
    .select(
      "-resume -selfDescription -jobDescription -__v -technicalQuestions -behavioralQuestions -skillGaps -preparationPlan",
    );
    /*
    ->.select() is used to include or exclude specific fields from the documents returned by a query.
        In Mongoose, the - prefix means exclude this field.
            For example:
                .select("-resume -jobDescription",...)
            This means:
                - Don't return resume.
                - Don't return jobDescription.
                  ...
                - Return all other fields.
    */

     res.status(200).json({
        message: "Interview reports fetched successfully.",
        interviewReports
    })
}

/**
 * @name generateResumePdfController
 * @description Controller to generate resume PDF based on user self description, resume and job description.
 * @access private
 */
async function generateResumePdfController(req,res){
    const { interviewId } = req.params

    const interviewReport=await interviewReportModel.findById(interviewId)

    if (!interviewReport) {
        return res.status(404).json({
            message: "Interview report not found."
        })
    }

     const { resume, jobDescription, selfDescription } = interviewReport

       const pdfBuffer = await generateResumePdf({ resume, jobDescription, selfDescription })

       res.set({
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename=resume_${interviewId}.pdf`
    })

    res.send(pdfBuffer)
}

module.exports = {
  generateInterviewReportController,
  getInterviewReportByIdController,
  getAllInterviewReportsController,
  generateResumePdfController
};
