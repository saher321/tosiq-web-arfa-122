import Customer from "../customers/customer.model.js"
import Project from './project.model.js'

export const getCustomerNames = async (req, res) => {
    try {
        const customers = await Customer.find({}).select("_id fullName").lean()
        const customerNames = customers.map((c) => ({
            id: c._id,
            text: c.fullName
        }))

        if (customerNames.length > 0) {
            return res.send({
                status: true,
                customerNames
            })
        } else {
            return res.send({
                status: false,
                message: "No customers were found"
            })
        }

    } catch (error) {
        console.log("Error:", error)
    }
}

export const getProjects = async (req, res) => {
    try {
        const projects = await Project.find({}).populate("customer")
        return res.send({
            status: true,
            projects
        })
    } catch (error) {
        console.log("Error:", error)
    }
}

export const addProject = async (req, res) => {
    const { title, customer, status, startDate, deadLine, notes } = req.body
    if (!title || !customer || !startDate || !deadLine) {
        return res.send({
            status: false,
            message: "Fill important field"
        })
    }
    try {
        const projectObt = {
            title, customer, status, startDate, deadLine, notes
        }

        const result = await Project.create(projectObt)
        if (result) {
            return res.send({
                status: true,
                message: "Project added successfull"
            })
        } else {
            return res.send({
                status: false,
                message: "Failed to add project"
            })
        }
    } catch (error) {
        console.log("Error:", error)
    }
}

export const deleteProject = async (req, res) => {
    const { id } = req.params
    if (!id) {
        return res.send({
            status: false,
            message: "Project id not found"
        })
    }

    try {
        const project = await Project.findByIdAndDelete({_id: id})

        if (!project) {
            return res.send({
                status: false,
                message: "Project not found!"
            })
        } else {
            const projects = await Project.find({}).populate("customer")
            return res.send({
                status: true,
                projects,
                message: "Project has been deleted"
            })
        }

    } catch (error) {
        console.log("Error:", error)
    }

}

export const editProject = async (req, res) => {
    const { id } = req.params
    if (!id) {
        return res.send({
            status: false,
            message: "Project id not found"
        })
    }
    try {
        const project = await Project.findById({_id: id})
        if (!project) {
            return res.send({
                status: false,
                message: "Project not found"
            })
        } else {
            return res.send({
                status: true,
                project
            })
        }
    } catch (error) {
        console.log("Error:", error)
    }
}