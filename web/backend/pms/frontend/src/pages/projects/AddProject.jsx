import React, { useEffect, useState } from 'react'
import WebLayout from '../../layouts/WebLayout.jsx'
import { Link, useNavigate } from 'react-router'
import { Users, UserPlus } from 'lucide-react'
import { ActionButton, InputField, SelectField } from '../../components/ComponentLibrary.jsx'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { C_NAMES_API } from '../../utils/server_apis.js'
import axios from 'axios'
import { projectStatuses } from '../../utils/common.js'

const AddProject = () => {
  const [loading, setLoading] = useState(false)
  const [ cNames, setCNames ] = useState([])
  const { register, handleSubmit } = useForm()
  const navigate = useNavigate()

  // const handleAddProject = async (data) => {
  //   try {
  //     setLoading(true)
  //     const response = await axios.post(ADD_CUSTOMER_API, data)
  //     if (response.data.status == true) {
  //       toast.success(response.data.message)
  //       navigate('/customers', { replace: true })
  //     } else {
  //       toast.error(response.data.message)
  //     }
  //   } catch (error) {
  //     toast.error('Internal server error!')
  //     console.log(error)
  //   } finally {
  //     setLoading(false)
  //   }
  // }

  const getCustomerNames = async () => {
    try {
      const response = await axios.get(C_NAMES_API)
      console.log(response.data)
      if (response.data.status == true) {
        setCNames(response.data.customerNames)
      } else {
        toast.error(response.data.message)
      }
    } catch (error) {
      toast.error('Internal server error!')
      console.log(error)
    }
  }

  useEffect(() => {
    getCustomerNames()
  }, [])

  return (
    <WebLayout>
      <div className=''>
        {/* Customer */}
        <section
          id='customers'
          className='bg-white rounded-2xl border border-slate-100 shadow-sm mb-8'
        >
          {/* Heading */}
          <div className='flex items-center justify-between p-5 md:p-6 border-b border-slate-100'>
            <div>
              <h3 className='font-bold text-lg'>Add Project</h3>
              <p className='text-xs text-slate-400 mt-1'>
                Add a new project to your list
              </p>
            </div>

            <Link
              to={'/projects'}
              className='flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition'
            >
              <Users size={17} />
              <span className='hidden sm:inline'>View All</span>
            </Link>
          </div>

          {/* Add Customer Form */}
          <div className='p-5 md:p-6'>
            <form
              // onSubmit={handleSubmit(handleAddProject)}
              className='grid grid-cols-12 gap-3'
            >
              <div className='col-span-6'>
                <label className='block text-sm font-semibold text-slate-700 mb-2'>
                  Title
                </label>
                <InputField
                  {...register('title')}
                  hint={'e.g LMS - PU'}
                />
              </div>

              <div className='col-span-6'>
                <label className='block text-sm font-semibold text-slate-700 mb-2'>
                  Customer / Client
                </label>
                
                <SelectField 
                {...register('customer')} 
                options={cNames}
                />
              </div>

              <div className='col-span-4'>
                <label className='block text-sm font-semibold text-slate-700 mb-2'>
                  Status
                </label>
                <SelectField {...register('status')} options={projectStatuses} />
              </div>

              <div className='col-span-4'>
                <label className='block text-sm font-semibold text-slate-700 mb-2'>
                  Start date
                </label>
                <InputField
                  {...register('startDate')}
                  type='date'
                />
              </div>
              
              <div className='col-span-4'>
                <label className='block text-sm font-semibold text-slate-700 mb-2'>
                  Deadline
                </label>
                <InputField
                  {...register('deadLine')}
                  type='date'
                />
              </div>
              
              <div className='col-span-12'>
                <label className='block text-sm font-semibold text-slate-700 mb-2'>
                  Notes
                </label>
                <InputField
                  {...register('notes')}
                  hint={"Type notes for your developer"}
                />
              </div>

              {/* Submit Button */}
              <div className='col-span-12 flex justify-end mt-2'>
                <ActionButton
                  disabled={loading}
                  text={loading ? 'Please wait...' : 'Add project'}
                />
              </div>
            </form>
          </div>
        </section>
      </div>
    </WebLayout>
  )
}

export default AddProject
