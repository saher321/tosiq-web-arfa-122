import mongoose from 'mongoose'

const projectSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true, // John      Marshal => John Marshal
    },
    customer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Customer',
        unique: true
    },
    status: {
        type: String,
        enum: ['active', 'pending', 'cancelled', 'completed'],
        default: 'pending'
    },
    startDate: {
        type: Date,
        require: true
    },
    deadLine: {
        type: Date,
        require: true
    },
    notes: {
        type: String,
        require: true
    },

}, { timestamps: true })

const Project = mongoose.model("Project", projectSchema)

export default Project