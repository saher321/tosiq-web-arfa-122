import React, { useState } from 'react'
import WebLayout from '../../layouts/WebLayout'
import { Pencil, Plus, Trash } from 'lucide-react'
import { Link } from 'react-router'

const Projects = () => {
    const [projects, setProjects] = useState([])

    return (
        <WebLayout>
            <div className="">
                {/* Customer */}
                <section id="customers" className="bg-white rounded-2xl border border-slate-100 shadow-sm mb-8">
                    <div className="flex items-center justify-between p-5 md:p-6 border-b border-slate-100">
                        <div>
                            <h3 className="font-bold text-lg">Projects1</h3>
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
                                    <th className="px-6 py-4 font-semibold">Notes</th>
                                    <th className="px-6 py-4 font-semibold">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr className="border-t border-slate-100 hover:bg-slate-50">
                                    <td className="px-6 py-5">
                                        <p className="font-semibold text-sm">Project Title</p>
                                    </td>
                                    <td className="px-6 py-5 w-48">
                                        <p className="font-semibold text-sm">Alex Martin</p>
                                    </td>
                                    <td className="px-6 py-5">
                                        <p className="font-semibold text-sm">Active</p>
                                    </td>
                                    <td className="px-6 py-5">
                                        2 Nov, 2026
                                    </td>
                                    <td className="px-6 py-5">
                                        13 Mar, 2027
                                    </td>
                                    <td className="px-6 py-5">
                                        Deploye on stagging first
                                    </td>
                                    <td className="px-6 py-5">
                                        <div className='flex items-center gap-3'>
                                            <Link className="text-slate-400 hover:text-blue-600">
                                                <Pencil size={20} />
                                            </Link>
                                            <button className="cursor-pointer text-slate-400 hover:text-blue-600">
                                                <Trash size={20} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>
            </div>
        </WebLayout>
    )
}

export default Projects