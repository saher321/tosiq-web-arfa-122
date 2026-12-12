import express from 'express'
import { addProject, deleteProject, getCustomerNames, getProjects } from './project.controller.js'

const projectRouter = express.Router()

projectRouter.get("/projects/customer-names", getCustomerNames)
projectRouter.get("/projects" , getProjects)
projectRouter.post("/projects/add", addProject)
projectRouter.delete("/projects/delete/:id", deleteProject)

export default projectRouter