//this route/api is used to connect/generate ai resopnse

const express=require("express");
const {authUser}=require("../middlewares/jwt.middleware")

const interviewRouter = express.Router()

/**
 * @route POST /api/interview/
 * @description generate new interview report on the basis of user self description,resume pdf and job description.
 * @access private
 */
interviewRouter.post("/",authUser)


//used inside app.js
module.exports=interviewRouter