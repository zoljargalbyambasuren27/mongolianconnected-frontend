'use client'

import React, { useEffect, useMemo, useState } from 'react'
import { useAuth } from '../../context/AuthContext'

interface ReactionState {
  likes: number
  dislikes: number
  hearts: number
  liked: boolean
  disliked: boolean
  hearted: boolean
}

interface Comment {
  id: string
  author: string
  text: string
  createdAt: string
  editedAt?: string
}

interface PostCardProps {
  id: string
  title: string
  location: string
  author: string
  createdAt: string
  description?: string
}

const DEFAULT_REACTIONS: ReactionState = {
  likes: 0,
  dislikes: 0,
  hearts: 0,
  liked: false,
  disliked: false,
  hearted: false,
}

const safeParse = <T,>(value: string | null, fallback: T): T => {
  if (!value) return fallback
  try {
    return JSON.parse(value) as T
  } catch {
    return fallback
  }
}

const formatFriendlyDate = (iso: string) => {
  try {
    return new Date(iso).toLocaleDateString()
  } catch {
    return iso
  }
}

export default function PostCard({
  id,
  title,
  location,
  author,
  createdAt,
  description,
}: PostCardProps) {
  const storageKeyReactions = useMemo(() => `jobpost:${id}:reactions`, [id])
  const storageKeyComments = useMemo(() => `jobpost:${id}:comments`, [id])

  const [reactions, setReactions] = useState<ReactionState>(DEFAULT_REACTIONS)
  const { user } = useAuth()
  const currentUserName = user ? user.firstname || user.lastname || user.email || 'You' : null

  const [comments, setComments] = useState<Comment[]>([])
  const [newComment, setNewComment] = useState('')
  const [editingCommentId, setEditingCommentId] = useState<string | null>(null)
  const [editingCommentText, setEditingCommentText] = useState('')

  useEffect(() => {
    setReactions(prev =>
      safeParse<ReactionState>(localStorage.getItem(storageKeyReactions), prev)
    )
    setComments(prev =>
      safeParse<Comment[]>(localStorage.getItem(storageKeyComments), prev)
    )
  }, [storageKeyComments, storageKeyReactions])

  useEffect(() => {
    localStorage.setItem(storageKeyReactions, JSON.stringify(reactions))
  }, [storageKeyReactions, reactions])

  useEffect(() => {
    localStorage.setItem(storageKeyComments, JSON.stringify(comments))
  }, [storageKeyComments, comments])

  const updateReaction = (type: 'like' | 'dislike' | 'heart') => {
    setReactions(prev => {
      const next = { ...prev }

      if (type === 'like') {
        const already = prev.liked
        next.liked = !already
        next.likes += already ? -1 : 1

        if (prev.disliked) {
          next.disliked = false
          next.dislikes = Math.max(0, next.dislikes - 1)
        }
      }

      if (type === 'dislike') {
        const already = prev.disliked
        next.disliked = !already
        next.dislikes += already ? -1 : 1

        if (prev.liked) {
          next.liked = false
          next.likes = Math.max(0, next.likes - 1)
        }
      }

      if (type === 'heart') {
        const already = prev.hearted
        next.hearted = !already
        next.hearts += already ? -1 : 1
      }

      return next
    })
  }

  const canComment = Boolean(user)

  const handleAddComment = () => {
    if (!canComment) return

    const trimmed = newComment.trim()
    if (!trimmed) return

    const comment: Comment = {
      id: String(Date.now()) + Math.random().toString(16).slice(2),
      author: currentUserName || 'You',
      text: trimmed,
      createdAt: new Date().toISOString(),
    }

    setComments(prev => [comment, ...prev])
    setNewComment('')
  }

  const startEditing = (comment: Comment) => {
    setEditingCommentId(comment.id)
    setEditingCommentText(comment.text)
  }

  const cancelEditing = () => {
    setEditingCommentId(null)
    setEditingCommentText('')
  }

  const saveEditedComment = () => {
    if (!editingCommentId) return
    const trimmed = editingCommentText.trim()
    if (!trimmed) return

    setComments(prev =>
      prev.map(c =>
        c.id === editingCommentId
          ? { ...c, text: trimmed, editedAt: new Date().toISOString() }
          : c
      )
    )
    cancelEditing()
  }

  const deleteComment = (commentId: string) => {
    setComments(prev => prev.filter(c => c.id !== commentId))
    if (editingCommentId === commentId) {
      cancelEditing()
    }
  }

  const commentCount = comments.length

  return (
    <div className="relative bg-white shadow hover:shadow-xl transition-shadow rounded-lg p-6 mb-4 border-l-4 border-indigo-500">
      {/* optional accent circle */}
      <div className="absolute -top-3 left-3 bg-indigo-500 h-6 w-6 rounded-full" />
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-2">
        <div className="min-w-0">
          <h3 className="text-xl font-semibold text-gray-800 truncate">{title}</h3>
          <p className="text-indigo-600 text-sm mt-1 flex items-center gap-2">
            <span className="inline-flex items-center gap-1">📍 {location}</span>
            •
            <span className="text-gray-400">{formatFriendlyDate(createdAt)}</span>
          </p>
          <p className="text-gray-700 text-sm mt-1">
            By <span className="font-medium text-indigo-700">{author}</span>
          </p>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <span className="font-medium">{commentCount}</span>
          <span>comments</span>
        </div>
      </div>

      {description ? (
        <p className="text-gray-700 text-sm mb-4 whitespace-pre-line">{description}</p>
      ) : null}

      <div className="flex flex-wrap gap-2 items-center mb-4">
        <button
          type="button"
          onClick={() => updateReaction('like')}
          className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-sm font-medium transition ${
            reactions.liked
              ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
              : 'border-gray-200 bg-white text-gray-600 hover:bg-gray-50'
          }`}
        >
          👍
          <span>{reactions.likes}</span>
        </button>
        <button
          type="button"
          onClick={() => updateReaction('dislike')}
          className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-sm font-medium transition ${
            reactions.disliked
              ? 'border-red-600 bg-red-50 text-red-700'
              : 'border-gray-200 bg-white text-gray-600 hover:bg-gray-50'
          }`}
        >
          👎
          <span>{reactions.dislikes}</span>
        </button>
        <button
          type="button"
          onClick={() => updateReaction('heart')}
          className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-sm font-medium transition ${
            reactions.hearted
              ? 'border-pink-600 bg-pink-50 text-pink-700'
              : 'border-gray-200 bg-white text-gray-600 hover:bg-gray-50'
          }`}
        >
          ❤️
          <span>{reactions.hearts}</span>
        </button>
      </div>

      <div className="border-t border-gray-200 pt-4">
        <div className="mb-3">
          <label className="sr-only" htmlFor={`new-comment-${id}`}>
            Add a comment
          </label>
          <textarea
            id={`new-comment-${id}`}
            value={newComment}
            onChange={e => setNewComment(e.target.value)}
            rows={2}
            disabled={!canComment}
            className={`w-full rounded-md border border-gray-200 p-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 ${
              !canComment ? 'cursor-not-allowed bg-gray-50 text-gray-400' : ''
            }`}
            placeholder={
              canComment
                ? 'Write a comment...'
                : 'Log in to post a comment'
            }
          />
          <div className="mt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setNewComment('')}
              disabled={!canComment}
              className={`rounded-md px-3 py-1 text-sm ${
                canComment ? 'text-gray-600 hover:bg-gray-100' : 'text-gray-400'
              }`}
            >
              Clear
            </button>
            <button
              type="button"
              onClick={handleAddComment}
              disabled={!canComment}
              className={`rounded-md px-3 py-1 text-sm font-medium text-white ${
                canComment
                  ? 'bg-indigo-600 hover:bg-indigo-500'
                  : 'bg-gray-300'
              }`}
            >
              Comment
            </button>
          </div>
        </div>

        {comments.length === 0 ? (
          <p className="text-sm text-gray-500">No comments yet. Be the first to comment.</p>
        ) : (
          <div className="space-y-3">
            {comments.map(comment => {
              const isEditing = editingCommentId === comment.id
              return (
                <div
                  key={comment.id}
                  className="rounded-lg border border-gray-100 bg-gray-50 p-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-gray-800">{comment.author}</p>
                      <p className="text-xs text-gray-500">
                        {formatFriendlyDate(comment.createdAt)}
                        {comment.editedAt ? ' • edited' : ''}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      {currentUserName === comment.author ? (
                        <>
                          <button
                            type="button"
                            onClick={() => startEditing(comment)}
                            className="rounded px-2 py-1 hover:bg-gray-100"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteComment(comment.id)}
                            className="rounded px-2 py-1 hover:bg-gray-100"
                          >
                            Delete
                          </button>
                        </>
                      ) : null}
                    </div>
                  </div>

                  {isEditing ? (
                    <div className="mt-2">
                      <textarea
                        value={editingCommentText}
                        onChange={e => setEditingCommentText(e.target.value)}
                        rows={2}
                        className="w-full rounded-md border border-gray-200 p-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                      />
                      <div className="mt-2 flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={cancelEditing}
                          className="rounded-md px-3 py-1 text-sm text-gray-600 hover:bg-gray-100"
                        >
                          Cancel
                        </button>
                        <button
                          type="button"
                          onClick={saveEditedComment}
                          className="rounded-md bg-indigo-600 px-3 py-1 text-sm font-medium text-white hover:bg-indigo-500"
                        >
                          Save
                        </button>
                      </div>
                    </div>
                  ) : (
                    <p className="mt-2 text-sm text-gray-800 whitespace-pre-line">
                      {comment.text}
                    </p>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
