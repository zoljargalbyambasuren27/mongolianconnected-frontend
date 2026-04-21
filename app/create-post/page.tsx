'use client'
import React, { useState } from 'react'
import ProtectedRoute from '../../components/ProtectedRoute'
import { useAuth } from '../../context/AuthContext'

export default function CreatePostPage() {
  const { user } = useAuth()
  const [title, setTitle] = useState('')
  const [location, setLocation] = useState('')
  const [content, setContent] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: API call to backend POST /posts
    console.log({ user, title, location, content })
    alert(`Post created by ${user?.email}: ${title} - ${location}`)
    setTitle('')
    setLocation('')
    setContent('')
  }

  return (
    <ProtectedRoute requiredRole="CREATE_POST">
      <div className="max-w-xl mx-auto bg-white shadow p-6 rounded mt-6">
        <h2 className="text-2xl font-semibold mb-4">Create Post</h2>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="border p-2 rounded w-full"
            required
          />
          <input
            type="text"
            placeholder="Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="border p-2 rounded w-full"
            required
          />
          <textarea
            placeholder="Content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="border p-2 rounded w-full"
            rows={5}
            required
          />
          <button className="bg-blue-500 text-white px-4 py-2 rounded">Submit</button>
        </form>
      </div>
    </ProtectedRoute>
  )
}