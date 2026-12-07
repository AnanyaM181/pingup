import React from 'react'
import { assets } from '../assets/assets'

const Login = () => {
    return (
        <div className='min-h-screen flex flex-col md:flex-row'>
            {/* Background Image */}
            <img src={assets.bgImage} alt="" className='fixed inset-0 w-full h-full object-cover -z-10'/>
        </div>
    )
}



export default Login
