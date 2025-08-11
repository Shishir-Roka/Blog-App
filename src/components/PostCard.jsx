import  service  from '../appwrite/configuration'
import { Link } from 'react-router-dom'

function PostCard({ $id, title, featureImage, content, status, $createdAt, authorName}) {
  
  
  const getPreviewText = (htmlContent) => {
    if (!htmlContent) return "Click to read more...";
    
    // Remove HTML tags and get first 120 characters
    const textContent = htmlContent.replace(/<[^>]*>/g, '');
    return textContent.length > 120 
      ? textContent.substring(0, 120) + "..." 
      : textContent;
  };

  // Format date
  const formatDate = (dateString) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  // Calculate estimated reading time
  const getReadingTime = (htmlContent) => {
    if (!htmlContent) return 1;
    const textContent = htmlContent.replace(/<[^>]*>/g, '');
    const words = textContent.split(' ').length;
    const minutes = Math.ceil(words / 200); // Average reading speed
    return Math.max(1, minutes);
  };

  return (
    <Link to={`/post/${$id}`} className="block h-full">
      <article className="group w-full bg-white shadow-lg rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 h-full flex flex-col">
        
        {/* Image Section */}
        <div className="relative h-48 bg-gradient-to-br from-gray-100 to-gray-200 overflow-hidden">
          <img
            src={service.getFileURL(featureImage)}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            loading="lazy"
          />
          
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          
          {/* Status Badge */}
          {status && (
            <div className="absolute top-3 right-3">
              <span className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider ${
                status === 'active' 
                  ? 'bg-green-500/90 text-white shadow-lg' 
                  : 'bg-yellow-500/90 text-white shadow-lg'
              } backdrop-blur-sm`}>
                {status === 'active' ? 'Published' : 'Draft'}
              </span>
            </div>
          )}

          {/* Reading Time Badge */}
          <div className="absolute bottom-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1">
              <svg className="w-3 h-3 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-xs font-medium text-gray-700">
                {getReadingTime(content)} min read
              </span>
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="p-5 flex-grow flex flex-col">
          {/* Date */}
          <div className="flex items-center gap-2 mb-3">
            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span className="text-sm text-gray-500 font-medium">
              {formatDate($createdAt)}
            </span>
          </div>

          {/* Title */}
          <h2 className="text-lg sm:text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-300 line-clamp-2 mb-3 leading-tight">
            {title}
          </h2>

          {/* Preview Text */}
          <p className="text-gray-600 text-sm leading-relaxed line-clamp-3 flex-grow mb-4">
            {getPreviewText(content)}
          </p>

          {/* Footer */}
          <div className="flex items-center justify-between pt-3 border-t border-gray-100">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                <span className="text-white text-xs font-semibold">{authorName.charAt(0)}</span>
              </div>
              <span className="text-sm font-medium text-gray-700">{authorName}</span>
            </div>
            
            <div className="flex items-center gap-1 text-blue-600 group-hover:text-blue-700 transition-colors duration-200">
              <span className="text-sm font-medium">Read More</span>
              <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>
        </div>

        {/* Hover Accent Line */}
        <div className="h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
      </article>
    </Link>
  );
}

export default PostCard
