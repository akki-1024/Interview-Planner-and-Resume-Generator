
/**
 * - job description: String
 * - resume text: String
 * - self description: String
 *  
 * - matchScore: Number
 * 
 * - Technical questions: 
 *      [{
 *          question: "",
 *          intention: "",
 *          answer: ""
 *      }] 
 * - Behavioral questions: 
 *      [{
 *          question: "",
 *          intention: "",
 *          answer: ""
 *      }]
 * - Skill gaps: 
 *      [{
 *         skill: "",
 *         severity: {
 *           type: String,
 *           enum: ["low", "medium", "high"]
 *         }
 *      }]
 * - preparation plan : 
 *      [{
 *          day: Number,
 *          topic: String,
 *          tasks: [String]        
 *      }]
 */

const { model, Schema } = require("mongoose");

// Sub schema
const technicalQuestionSchema = new Schema({
    question: {
        type: String,
        required: true
    },
    intention: {
        type: String,
        required: true
    },
    answer: {
        type: String,
        required: true
    }
}, {
    _id: false // no need to create _id
});


// Sub schema
const behavioralQuestionSchema = new Schema({
    question: {
        type: String,
        required: true
    },
    intention: {
        type: String,
        required: true
    },
    answer: {
        type: String,
        required: true
    }
}, {
    _id: false // no need to create _id
});

// Sub schema
const skillGapSchema = new Schema({
    skill: {
        type: String,
        required: true
    },
    severity: {
        type: String,
        enum: ["low", "medium", "high"],
        required: true
    },
}, {
    _id: false // no need to create _id
});

// Sub schema
const preparationPlanSchema = new Schema({
    day: {
        type: Number,
        required: true
    },
    focus: {
        type: String,
        required: true
    },
    tasks: [{
        type: String,
        required: true
    }]
}, {
    _id: false // no need to create _id
});

const interviewReportSchema = new Schema({
    jobDescription: {
        type: String,
        required: [true, "Job description is required"]
    },
    resume: {
        type: String
    },
    selfDescription: {
        type: String
    },
    matchScore: {
        type: Number,
        min: 0,
        max: 100
    },
    technicalQuestions: [technicalQuestionSchema],
    behavioralQuestions: [behavioralQuestionSchema],
    skillGaps: [skillGapSchema],
    preparationPlan: [preparationPlanSchema],
    user: {
        type: Schema.Types.ObjectId,
        ref: "users"
    },
    title: {
        type: String,
        require: true
    }
}, {
    timestamps: true
});

const interviewReportModel = model("interviewReport", interviewReportSchema);

module.exports = interviewReportModel;