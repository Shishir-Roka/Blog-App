import  service  from '../appwrite/configuration'
import { Link } from 'react-router-dom'

function PostCard({ $id, title, featureImage }) {
 


  return (
    <Link to={`/posts/${$id}`} >
      <div className='w-full h-64 bg-white shadow-md rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300'>
        <div className=' h-40 bg-gray-200 flex items-center justify-center'>
          <img src={service.getFileURL(featureImage)} alt={title} className="rounded-xl" />

         
        </div>
      <h2>{title}</h2>
      </div>
    </Link>
  )
}

export default PostCard
