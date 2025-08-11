import React, { useEffect } from 'react'
import { Container } from '../components'
import PostCard from '../components/PostCard'
import {useNavigate, useParams } from 'react-router-dom'
import service from '../appwrite/configuration'
import PostForm from '../components/post-form/PostForm'

function EditPost() {

  const [post, setPost] = React.useState(null)
  const { slug } = useParams();
  
  const navigate = useNavigate()

  useEffect(() => {
    if(slug){
      const fetchPost = async () => {
        try {
          const postData = await service.getPost(slug)
          setPost(postData)
        } catch (error) {
          console.error('Error fetching post:', error)
      
        }
      }
      fetchPost()

    }
    else{
      navigate('/')
    }


},[slug,navigate])
  
  if (!post) {
    return null
  }else{
 return (
  <div className='w-full'>
    <Container>
      <div className='w-full'>
        <PostForm post={post} />
      </div>
    </Container>
  </div>
)

  }


}

export default EditPost
