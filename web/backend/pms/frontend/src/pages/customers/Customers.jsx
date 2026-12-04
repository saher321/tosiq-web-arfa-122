import React, { useEffect, useState } from 'react'
import WebLayout from '../../layouts/WebLayout'
import { MoreHorizontal, Pencil, Plus, Trash } from 'lucide-react'
import axios from 'axios'
import { CUSTOMERS_API, DEL_CUSTOMER_API } from '../../utils/server_apis.js'
import toast from 'react-hot-toast'
import { Link } from 'react-router'


const Customers = () => {
    const [customers, setCustomers] = useState([])

    const getAllCustomers = async () => {
        try {
            const response = await axios.get(CUSTOMERS_API)
            if (response.data.status == true) {
                setCustomers(response.data.customers)
            } else {
                toast.error(response.data.message)
            }
        } catch (error) {
            console.log("Error:", error)
        }
    }

    const handleDeleteCustomer = async (id) => {
        if (!confirm("Delete this record permanently?")) return;
        try {
            const response = await axios.delete(`${DEL_CUSTOMER_API}/${id}`)
            if (response.data.status == true){
                toast.success(response.data.message)
                setCustomers(response.data.customers)
            } else {
                toast.error(response.data.message)
            }
        } catch (error) {
            toast.error("Internal server error")
            console.log("Error:", error)
        }
    }

    useEffect(() => {
        getAllCustomers()
    }, [])

    return (
        <WebLayout>
            <div className="">
                {/* Customer */}
                <section id="customers" className="bg-white rounded-2xl border border-slate-100 shadow-sm mb-8">
                    <div className="flex items-center justify-between p-5 md:p-6 border-b border-slate-100">
                        <div>
                            <h3 className="font-bold text-lg">Customers</h3>
                            <p className="text-xs text-slate-400 mt-1">Operate your client on one go</p>
                        </div>
                        <Link to={'/customers/add'} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-xl text-sm font-semibold">
                            <Plus size={17} /> <span className="hidden sm:inline">New Customer</span>
                        </Link>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left min-w-[600px]">
                            <thead className="bg-slate-50 text-xs text-slate-400 uppercase">
                                <tr>
                                    <th className="px-6 py-4 font-semibold">Full Name</th>
                                    <th className="px-6 py-4 font-semibold">Email</th>
                                    <th className="px-6 py-4 font-semibold">Contact</th>
                                    <th className="px-6 py-4 font-semibold">Address</th>
                                    <th className="px-6 py-4 font-semibold">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {customers.map((customer, i) => (
                                    <tr key={i} className="border-t border-slate-100 hover:bg-slate-50">
                                        <td className="px-6 py-5">
                                            <p className="font-semibold text-sm">{customer.fullName}</p>
                                        </td>
                                        <td className="px-6 py-5 w-48">
                                            <p className="font-semibold text-sm">{customer.email}</p>
                                        </td>
                                        <td className="px-6 py-5">
                                            <p className="font-semibold text-sm">{customer.contact}</p>
                                        </td>
                                        <td className="px-6 py-5">
                                            {customer.address}
                                        </td>
                                        <td className="px-6 py-5">
                                            <div className='flex items-center gap-3'>
                                                <Link to={`/customers/edit/${customer._id}`} className="text-slate-400 hover:text-blue-600">
                                                    <Pencil size={20} />
                                                </Link>
                                                <button onClick={() => handleDeleteCustomer(customer._id)} className="cursor-pointer text-slate-400 hover:text-blue-600">
                                                    <Trash size={20} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>
            </div>
        </WebLayout>
    )
}

export default Customers