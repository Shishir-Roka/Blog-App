import React from 'react'
import { Container } from '../components'
import PostCard from '../components/PostCard'
import {useNavigate, useParams } from 'react-router-dom'
import service from '../appwrite/configuration'

function EditPost() {

  const [post, setPost] = React.useState(null)
  const{slug} = useParams()
  const navigate = useNavigate()

  useEffect(() => {
    if(slug){
      const fetchPost = async () => {
        try {
          const postData = await service.getPostBySlug(slug)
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
    <div className='w-full py-8'>
      <Container>
        <div className='flex flex-wrap '>
          <div className='w-full sm:w-1/2 md:w-1/3 lg:w-1/4 p-4'>
            <PostCard post={post}  />
          </div>
        </div>
      </Container>
    </div>
  )

  }


}

export default EditPost
