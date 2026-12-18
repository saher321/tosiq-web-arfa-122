import express from 'express'
import { addProject, deleteProject, editProject, getCustomerNames, getProjects, updateProject } from './project.controller.js'
import { isAdmin } from '../../middlewares/isAdmin.js'

const projectRouter = express.Router()

projectRouter.get("/projects/customer-names", getCustomerNames)
projectRouter.get("/projects" , getProjects)
projectRouter.post("/projects/add", addProject)
projectRouter.delete("/projects/delete/:id", isAdmin, deleteProject)
projectRouter.get("/projects/edit/:id", editProject)
projectRouter.put("/projects/update", updateProject)

export default projectRouter