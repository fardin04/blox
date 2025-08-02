import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { login } from "../../store/authSlice.js";
import Logo from './containers/Logo';
import Input from './Input';
import Button from './Button';
import { useDispatch } from 'react-redux'
import { useForm } from 'react-hook-form'
import authService from "../../appwrite/auth.js";

function Login() {
    const navigate = useNavigate()  
    const dispatch = useDispatch()
    const { register, handleSubmit } = useForm()
    const [error, setError] = useState(null)

    const handleLogin = async (data) => {
        setError(null)
        try {
            const session = await authService.login(data)
            if (session) {
                const user = await authService.getCurrentUser()
                dispatch(login(user))
                navigate('/')
            } else {
                setError('Login failed. Please try again.')
            }
        } catch (error) {
            setError(error.message)
        }
    }

    return (
        <div className='flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 px-4'>
            <div className='w-full max-w-md bg-white rounded-2xl shadow-xl p-8 sm:p-10'>
                <div className='flex flex-col items-center mb-8'>
                    <div className='w-20 h-20 mb-4'>
                        <Logo width='100%' />
                    </div>
                    <h2 className='text-3xl font-bold text-gray-900 text-center'>Welcome back</h2>
                    <p className='mt-2 text-gray-600 text-center'>
                        Don't have an account?{' '}
                        <Link 
                            to='/signup' 
                            className='font-medium text-indigo-600 hover:text-indigo-500 transition-colors'
                        >
                            Sign up
                        </Link>
                    </p>
                </div>

                {error && (
                    <div className='mb-4 p-3 bg-red-50 text-red-700 rounded-lg text-sm'>
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit(handleLogin)} className='space-y-6'>
                    <div className='space-y-4'>
                        <Input
                            type='email'
                            label='Email address'
                            placeholder='Enter your email'
                            {...register('email', { 
                                required: 'Email is required',
                                pattern: {
                                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                    message: 'Invalid email address'
                                }
                            })}
                        />
                        <Input
                            type='password'
                            label='Password'
                            placeholder='Enter your password'
                            {...register('password', { 
                                required: 'Password is required',
                                minLength: {
                                    value: 8,
                                    message: 'Password must be at least 8 characters'
                                }
                            })}
                        />
                    </div>

                    <div className='flex items-center justify-between'>
                        <div className='flex items-center'>
                            <input
                                id='remember-me'
                                name='remember-me'
                                type='checkbox'
                                className='h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded'
                            />
                            <label htmlFor='remember-me' className='ml-2 block text-sm text-gray-700'>
                                Remember me
                            </label>
                        </div>

                        <div className='text-sm'>
                            <Link 
                                to='/forgot-password' 
                                className='font-medium text-indigo-600 hover:text-indigo-500'
                            >
                                Forgot password?
                            </Link>
                        </div>
                    </div>

                    <div>
                        <Button 
                            type='submit' 
                            className='w-full py-3 text-base font-medium'
                            bgColor='bg-indigo-600'
                            hoverBgColor='hover:bg-indigo-700'
                        >
                            Sign in
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default Login

