import React, { useEffect, useState } from 'react'
import WebLayout from '../../layouts/WebLayout.jsx'
import { Link, useNavigate, useParams } from 'react-router'
import { Users } from 'lucide-react'
import { ActionButton, InputField, SelectField } from '../../components/ComponentLibrary.jsx'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { C_NAMES_API, EDIT_PROJECT_API, UPDATE_PROJECT_API } from '../../utils/server_apis.js'
import axios from 'axios'
import { projectStatuses } from '../../utils/common.js'

const EditProject = () => {
  const [loading, setLoading] = useState(false)
  const [ cNames, setCNames ] = useState([])
  const { register, handleSubmit, reset } = useForm()
  const { id } = useParams()
  const navigate = useNavigate()

  const getCustomerNames = async () => {
    try {
      const response = await axios.get(C_NAMES_API)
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

  const getEditProject = async () => {
    try {
      const response = await axios.get(`${EDIT_PROJECT_API}/${id}`)
      if (response.data.status == true) {
        console.log(response.data.project)
        reset(response.data.project)
      } else {
        toast.error(response.data.message)
      }
    } catch (error) {
      toast.error('Internal server error!')
      console.log(error)
    }
  }

  const handleUpdateProject = async (data) => {
    try {
      setLoading(true)
      const newData = {
        id, title: data.title, customer: data.customer,
        status: data.status, startDate: data.startDate,
        deadLine: data.deadLine, notes: data.notes
      }
      const response = await axios.put(UPDATE_PROJECT_API, newData)
      if (response.data.status == true) {
        toast.success(response.data.message)
        navigate('/projects', {replace: true})
      } else {
        toast.error(response.data.message)
      }
    } catch (error) {
      toast.error('Internal server error!')
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getCustomerNames()
  }, [])

  useEffect(() => {
    if (id) {
      getEditProject()
    }
  }, [id])

  return (
    <WebLayout>
      <div className=''>
        {/* Project */}
        <section
          id='projects'
          className='bg-white rounded-2xl border border-slate-100 shadow-sm mb-8'
        >
          {/* Heading */}
          <div className='flex items-center justify-between p-5 md:p-6 border-b border-slate-100'>
            <div>
              <h3 className='font-bold text-lg'>Edit Project [{id}]</h3>
              <p className='text-xs text-slate-400 mt-1'>
                Update project to your list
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

          {/* Update Project Form */}
          <div className='p-5 md:p-6'>
            <form
              onSubmit={handleSubmit(handleUpdateProject)}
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
                  text={loading ? 'Please wait...' : 'Update project'}
                />
              </div>
            </form>
          </div>
        </section>
      </div>
    </WebLayout>
  )
}

export default EditProject
