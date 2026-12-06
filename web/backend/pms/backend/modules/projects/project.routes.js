import express from 'express'
import { addProject, getCustomerNames } from './project.controller.js'

const projectRouter = express.Router()

projectRouter.get("/projects/customer-names", getCustomerNames)
projectRouter.post("/projects/add", addProject)

export default projectRouter