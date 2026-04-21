'use client'
import React, { useEffect, useState } from 'react'
import { fetchPosts } from '../api/posts'
import PostCard from '../components/post/PostCard'

export default function HomePage() {
  const [posts, setPosts] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const getPosts = async () => {
      try {
        const data = await fetchPosts()
        setPosts(data)
      } catch {
        setError('Failed to load posts')
      } finally {
        setLoading(false)
      }
    }
    getPosts()
  }, [])

  if (loading) return <div className="text-center mt-10">Loading posts...</div>
  if (error) return <div className="text-center mt-10 text-red-500">{error}</div>

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white py-10">
      <div className="max-w-4xl mx-auto mt-6 px-4">
        <h2 className="text-4xl font-extrabold mb-6 text-center text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
          Recent Posts
        </h2>
        <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2">
          {posts.map(post => (
            <PostCard
              key={post.id}
              id={post.id}
              title={post.title}
              location={post.location}
              author={post.author}
              createdAt={post.createdAt}
              description={post.description}
            />
          ))}
        </div>
      </div>
    </div>
  )
}