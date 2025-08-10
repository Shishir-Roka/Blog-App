import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import service from '../appwrite/configuration'
import PostCard from '../components/PostCard';

function Post() {
  const { slug  } = useParams()
  const [posts, setPost] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const fetchedPost = await service.getPosts([])
        if (fetchedPost) {
          setPost(fetchedPost.documents)
          console.log('fetchedPost:', fetchedPost);
          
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
  }, [slug])

  if (loading) {
    return <div className="text-center py-8">Loading post...</div>
  }

  if (error) {
    return <div className="text-center py-8 text-red-600">{error}</div>
  }

   return (
    <div className="w-full py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-2xl font-bold mb-6">Latest Posts</h1>
        <div className="flex flex-wrap">
          {posts.map((post) => (
            <div key={post.$id} className="w-full sm:w-1/2 md:w-1/3 lg:w-1/4 p-4">
              <div className="bg-white shadow-md rounded-lg p-6">
                <PostCard {...post} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Post
