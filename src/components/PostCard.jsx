import  service  from '../appwrite/configuration'
import { Link } from 'react-router-dom'

function PostCard({ $id, title, featureImage }) {
 
return (
  <Link to={`/post/${$id}`}>
    <div className="group w-full bg-white shadow-md rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
      
      {/* Image Section */}
      <div className="relative h-48 bg-gray-100 overflow-hidden">
        <img
          src={service.getFileURL(featureImage)}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* Text Section */}
      <div className="p-4">
        <h2 className="text-lg font-semibold text-gray-800 group-hover:text-indigo-600 transition-colors duration-300 line-clamp-2">
          {title}
        </h2>
      </div>
    </div>
  </Link>
);

}

export default PostCard
