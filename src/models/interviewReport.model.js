// contains schema for saving ai generated report

const mongoose = require("mongoose");

const technicalQuestionSchema = new mongoose.Schema(
  {
    question: {
      type: String,
      required: [true, "Technical questions are required"],
    },
    intention: {
      type: String,
      required: [true, "Intention is required"],
    },
    answer: {
      type: String,
      required: [true, "Answer is required"],
    },
  },
// the { _id: false } tells Mongoose:
// don't automatically generate an _id field for these nested documents.
  { _id: false },
);

const behavioralQuestionSchema = new mongoose.Schema({
    question: {
        type: String,
        required: [ true, "Technical question is required" ]
    },
    intention: {
        type: String,
        required: [ true, "Intention is required" ]
    },
    answer: {
        type: String,
        required: [ true, "Answer is required" ]
    }
}, {
    _id: false
})


const skillGapSchema = new mongoose.Schema({
    skill: {
        type: String,
        required: [ true, "Skill is required" ]
    },
    //how much necessity you need to learn this skills
    severity: {
        type: String,
        enum: [ "low", "medium", "high" ],
        required: [ true, "Severity is required" ]
    }
}, {
    _id: false
})


const preparationPlanSchema = new mongoose.Schema({
    day: {
        type: Number,
        required: [ true, "Day is required" ]
    },
    focus: {
        type: String,
        required: [ true, "Focus is required" ]
    },
    tasks: [ {
        type: String,
        required: [ true, "Task is required" ]
    } ]
})


/***
 * - Job description schema
 * - resume in text format
 * - self descritpion
 * - matchscore
 * - user
 * - title
 * - Technical questions:[
 *          {
 *          question:"",
 *           intention:"",
 *          answer:""
 *          },{...}, ...]
 * - Behavioral questions:[
 *         {
 *          question:"",
 *          intention:"",
 *          answer:""
 *          },{...}, ...]
 * 
 * - skills gap:[{
 *          skill:"",
 *          severity:{
 *                type:String,
 *                 enum:["low","medium","high"]
 *              } 
 * },{...}, ...]
 * - reparationPlan:[{
 *             day:Number,
 *              focus:String,
 *             task:[string,string,...]
 *          },{...}, ...]
 */
const interviewReportSchema = new mongoose.Schema(
  {
    jobDescription: {
      type: String,
      required: [true, "Job description is required"],
    },
    resume: {
      type: String,
    },
    selfDescription: {
      type: String,
    },
    matchScore: {
      type: Number,
      min: 0,
      max: 100,
    },
    user: {
    // This establishes a relationship between your InterviewReport collection and your Users collection.
    // ObjectId: Defines a field that stores a MongoDB document's unique identifier.
    // Note: ref itself does not create a relationship or fetch data. It provides the model reference that Mongoose uses when you call populate().
      type: mongoose.Schema.Types.ObjectId,
      ref: "users",
    },
    title: {
      type: String,
      required: [true, "Job title is required"],
    },
    technicalQuestions: [technicalQuestionSchema],
    behavioralQuestions: [ behavioralQuestionSchema ],
    //contains skills missing in your resume
    skillGaps: [ skillGapSchema ],
    preparationPlan: [ preparationPlanSchema ],
  },
  { timestamps: true },
);

const interviewReportModel = mongoose.model(
  "interviewReport",
  interviewReportSchema,
);
module.exports = interviewReportModel;
