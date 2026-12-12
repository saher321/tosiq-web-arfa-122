import express from 'express'
import { addProject, deleteProject, editProject, getCustomerNames, getProjects } from './project.controller.js'

const projectRouter = express.Router()

projectRouter.get("/projects/customer-names", getCustomerNames)
projectRouter.get("/projects" , getProjects)
projectRouter.post("/projects/add", addProject)
projectRouter.delete("/projects/delete/:id", deleteProject)
projectRouter.get("/projects/edit/:id", editProject)

export default projectRouter