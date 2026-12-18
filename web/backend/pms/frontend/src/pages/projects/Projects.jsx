import React, { useState } from 'react'
import WebLayout from '../../layouts/WebLayout'
import { Pencil, Plus, Trash } from 'lucide-react'
import { Link } from 'react-router'
import { useEffect } from 'react'
import axios from 'axios'
import { DEL_PROJECT_API, PROJECTS_API } from '../../utils/server_apis'
import moment from 'moment';
import toast from 'react-hot-toast'
import { useAuth } from '../../store/useAuth.js'

const Projects = () => {
    const [projects, setProjects] = useState([])
    const token = useAuth(state => state.token)

    const getAllProjects = async () => {
        try {
            const response = await axios.get(PROJECTS_API)
            if (response.data.status == true) {
                setProjects(response.data.projects)
            }
        } catch (error) {
            console.log("Error", error)
        }
    }

    const handleDeleteProject = async (id) => {
        if (!confirm("Delete this project forever?")) return;
        try {
            const response = await axios.delete(`${DEL_PROJECT_API}/${id}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
            if (response.data.status == true) {
                toast.success(response.data.message)
                setProjects(response.data.projects)
            } else {
                toast.error(response.data.message)
            }
        } catch (error) {
            toast.error("Internal server error, try again later!")
            console.log("Error:", error)
        }
    }

    useEffect(() => {
        getAllProjects()
    }, [])

    return (
        <WebLayout>
            <div className="">
                {/* Customer */}
                <section id="customers" className="bg-white rounded-2xl border border-slate-100 shadow-sm mb-8">
                    <div className="flex items-center justify-between p-5 md:p-6 border-b border-slate-100">
                        <div>
                            <h3 className="font-bold text-lg">Projects</h3>
                            <p className="text-xs text-slate-400 mt-1">Manage your client project</p>
                        </div>
                        <Link to={'/projects/add'} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-xl text-sm font-semibold">
                            <Plus size={17} /> <span className="hidden sm:inline">New Project</span>
                        </Link>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left min-w-[600px]">
                            <thead className="bg-slate-50 text-xs text-slate-400 uppercase">
                                <tr>
                                    <th className="px-6 py-4 font-semibold">Title</th>
                                    <th className="px-6 py-4 font-semibold">Customer</th>
                                    <th className="px-6 py-4 font-semibold">Status</th>
                                    <th className="px-6 py-4 font-semibold">Start date</th>
                                    <th className="px-6 py-4 font-semibold">Deadline</th>
                                    <th className="px-6 py-4 font-semibold">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                { projects.length > 0 ? 
                                projects.map((project, i) => {
                                    return (
                                        <tr key={i} className="border-t border-slate-100 hover:bg-slate-50">
                                            <td className="px-6 py-5">
                                                <p className="font-semibold text-sm">{project.title}</p>
                                            </td>
                                            <td className="px-6 py-5 w-48">
                                                <p className="font-semibold text-sm">{project.customer?.fullName}</p>
                                            </td>
                                            <td className="px-6 py-5">
                                                { project.status == "active" ? 
                                                <span className="rounded p-1 text-blue-700 bg-blue-200 text-xs capitalize">{project.status}</span> : 
                                                project.status == "pending" ? 
                                                <span className="rounded p-1 text-yellow-700 bg-yellow-200 text-xs capitalize">{project.status}</span> :
                                                project.status == "cancelled" ? 
                                                <span className="rounded p-1 text-red-700 bg-red-200 text-xs capitalize">{project.status}</span> :
                                                project.status == "completed" && 
                                                <span className="rounded p-1 text-green-700 bg-green-200 text-xs capitalize">{project.status}</span>
                                                }
                                            </td>
                                            <td className="px-6 py-5">
                                                {moment(project.startDate).format('ll')}
                                            </td>
                                            <td className="px-6 py-5">
                                                {moment(project.deadLine).format('ll')}
                                            </td>
                                            <td className="px-6 py-5">
                                                <div className='flex items-center gap-3'>
                                                    <Link to={`/projects/edit/${project._id}`} className="text-slate-400 hover:text-blue-600">
                                                        <Pencil size={20} />
                                                    </Link>
                                                    <button onClick={() => handleDeleteProject(project._id)} className="cursor-pointer text-slate-400 hover:text-blue-600">
                                                        <Trash size={20} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    )
                                }) :
                                <tr>
                                    <td colSpan={6}>No records were found</td>
                                </tr>
                                }
                            </tbody>
                        </table>
                    </div>
                </section>
            </div>
        </WebLayout>
    )
}

export default Projects