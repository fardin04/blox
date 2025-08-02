import React, { useState } from 'react'
import service from '../../appwrite/auth'
import { Link, useNavigate } from 'react-router-dom'
import { login } from '../../store/authSlice'
import Logo from './containers/Logo'
import Input from './Input'
import { useDispatch } from 'react-redux'
import { useForm } from 'react-hook-form'
import Button from './Button'

function Signup() {
    const navigate = useNavigate()
    const [error, setError] = useState("")
    const dispatch = useDispatch()
    const { register, handleSubmit, formState: { errors } } = useForm()

    const create = async(data) => {
        setError("")
        try {
            const userData = await service.createAccount(data)
            if (userData) {
                const userData = await service.getCurrentUser()
                if(userData) dispatch(login(userData));
                navigate("/")
            }
        } catch (error) {
            setError(error.message)
        }
    }

    return (
        <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 px-4 py-12">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 sm:p-10">
                <div className="flex flex-col items-center mb-8">
                    <div className="w-20 h-20 mb-4">
                        <Logo width="100%" />
                    </div>
                    <h2 className="text-3xl font-bold text-gray-900 text-center">Create your account</h2>
                    <p className="mt-2 text-gray-600 text-center">
                        Already have an account?{' '}
                        <Link
                            to="/login"
                            className="font-medium text-indigo-600 hover:text-indigo-500 transition-colors"
                        >
                            Sign in
                        </Link>
                    </p>
                </div>

                {error && (
                    <div className="mb-6 p-3 bg-red-50 text-red-700 rounded-lg text-sm">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit(create)} className="space-y-6">
                    <div className="space-y-5">
                        <Input
                            label="Full Name"
                            placeholder="Enter your full name"
                            {...register("name", {
                                required: "Name is required",
                                minLength: {
                                    value: 3,
                                    message: "Name must be at least 3 characters"
                                }
                            })}
                            error={errors.name?.message}
                        />
                        <Input
                            label="Email Address"
                            placeholder="Enter your email"
                            type="email"
                            {...register("email", {
                                required: "Email is required",
                                pattern: {
                                    value: /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
                                    message: "Invalid email address"
                                }
                            })}
                            error={errors.email?.message}
                        />
                        <Input
                            label="Password"
                            type="password"
                            placeholder="Enter your password"
                            {...register("password", {
                                required: "Password is required",
                                minLength: {
                                    value: 8,
                                    message: "Password must be at least 8 characters"
                                }
                            })}
                            error={errors.password?.message}
                        />
                    </div>

                    <div className="flex items-center">
                        <input
                            id="terms"
                            name="terms"
                            type="checkbox"
                            className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                            {...register("terms", {
                                required: "You must accept the terms and conditions"
                            })}
                        />
                        <label htmlFor="terms" className="ml-2 block text-sm text-gray-700">
                            I agree to the{' '}
                            <Link to="/terms" className="text-indigo-600 hover:text-indigo-500">
                                Terms and Conditions
                            </Link>
                        </label>
                    </div>
                    {errors.terms && (
                        <p className="mt-1 text-sm text-red-600">{errors.terms.message}</p>
                    )}

                    <Button 
                        type="submit" 
                        className="w-full py-3"
                        bgColor="bg-indigo-600"
                        hoverBgColor="hover:bg-indigo-700"
                    >
                        Create Account
                    </Button>
                </form>
            </div>
        </div>
    )
}

export default Signup