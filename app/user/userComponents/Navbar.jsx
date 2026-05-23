import { LogOutIcon } from 'lucide-react'
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import {logout} from '../app/features/authSlice'

const Navbar = () => {
    const {user} = useSelector(state=> state.auth)
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const logoutUser = ()=>{
        navigate('/')
        dispatch(logout())
    }

  return (
    <div className="flex justify-between items-center md:px-30 px-5 py-5 shadow-[3px_3px_10px_rgba(0,0,0,0.1)] bg-linear-to-b from-cyan-100 hover:shadow-[3px_3px_10px_rgba(0,0,0,0.2)] transition-all">
        <Link to='/' className='text-lg text-teal-500 font-medium'><span className='bg-blue-400 px-2 rounded text-white'>RESUME</span> <span className='text-teal-600'>BUILDER</span></Link>
        <div className="flex items-center md:gap-10 gap-3">
            <h1 className='text-sm hidden md:block font-medium text-gray-700 capitalize'>Hi, {user?.name}</h1>
            <button onClick={logoutUser} className='border border-gray-300 px-5 py-2 text-xs rounded-full hover:border-gray-400 hover:bg-gray-100 transition-all flex items-center gap-1'>
                <LogOutIcon size={13}/> Logout
            </button>
        </div>
    </div>
  )
}

export default Navbar