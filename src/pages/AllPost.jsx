import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import service from '../appwrite/configuration'

function Post() {
  const { id } = useParams()
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const fetchedPost = await service.getPost(id)
        if (fetchedPost) {
          setPost(fetchedPost)
        } else {
          setError('Post not found')
        }
      } catch (err) {
        setError('Failed to load post')
      } finally {
        setLoading(false)
      }
    }
    fetchPost()
  }, [id])

  if (loading) {
    return <div className="text-center py-8">Loading post...</div>
  }

  if (error) {
    return <div className="text-center py-8 text-red-600">{error}</div>
  }

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4">{post.title}</h1>
      {post.featureImage && (
        <img
          src={service.getFilePreview(post.featureImage)}
          alt={post.title}
          className="mb-6 rounded"
        />
      )}
      <div dangerouslySetInnerHTML={{ __html: post.content }} />
    </div>
  )
}

export default Post
