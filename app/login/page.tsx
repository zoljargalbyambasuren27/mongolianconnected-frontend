'use client'
import React, { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { useRouter, useSearchParams } from 'next/navigation'

export default function LoginPage() {
  const { login, signup } = useAuth()
  const router = useRouter()
  const searchParams = useSearchParams()
  const isRegisterMode = searchParams.get('mode') === 'register'

  const [form, setForm] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    firstname: '',
    lastname: '',
    phone: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault()
    try {
      if (isRegisterMode) {
        if (form.password !== form.confirmPassword) {
          alert("Passwords don't match")
          return
        }
        await signup({
          email: form.email,
          password: form.password,
          firstname: form.firstname,
          lastname: form.lastname,
          phone: form.phone,
        })
      } else {
        await login(form.email, form.password)
      }
      router.push('/')
    } catch (err) {
      console.error(err)
      alert(isRegisterMode ? 'Signup failed' : 'Login failed')
    }
  }

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white shadow rounded">
      <h2 className="text-2xl font-semibold mb-4">
        {isRegisterMode ? 'Register' : 'Login'}
      </h2>

      <form onSubmit={handleSubmit}>
        {isRegisterMode && (
          <>
            <input
              type="text"
              name="firstname"
              placeholder="First Name"
              value={form.firstname}
              onChange={handleChange}
              className="border p-2 rounded w-full mb-2"
            />
            <input
              type="text"
              name="lastname"
              placeholder="Last Name"
              value={form.lastname}
              onChange={handleChange}
              className="border p-2 rounded w-full mb-2"
            />
            <input
              type="text"
              name="phone"
              placeholder="Phone"
              value={form.phone}
              onChange={handleChange}
              className="border p-2 rounded w-full mb-2"
            />
          </>
        )}

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="border p-2 rounded w-full mb-2"
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          className="border p-2 rounded w-full mb-2"
        />

        {isRegisterMode && (
          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={form.confirmPassword}
            onChange={handleChange}
            className="border p-2 rounded w-full mb-2"
          />
        )}

        <button
          type="submit"
          className="w-full bg-blue-500 text-white px-4 py-2 rounded mt-2"
        >
          {isRegisterMode ? 'Register' : 'Login'}
        </button>
      </form>

      <p className="text-center mt-4 text-gray-600 text-sm">
        {isRegisterMode ? 'Already have an account?' : "Don't have an account?"}{' '}
        <button
          onClick={() =>
            router.push(`/login?mode=${isRegisterMode ? 'login' : 'register'}`)
          }
          className="text-blue-500 underline"
        >
          {isRegisterMode ? 'Login' : 'Register'}
        </button>
      </p>
    </div>
  )
}