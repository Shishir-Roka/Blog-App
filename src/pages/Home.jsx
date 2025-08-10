import React, { useEffect, useState } from 'react';
import service from '../appwrite/configuration';
import PostCard from '../components/PostCard';

function Home() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    let isMounted = true;
    const fetchPosts = async () => {
      try {
        const response = await service.getPosts();
        if (isMounted) {
          setPosts(response.documents || []); // ✅ FIX
        }
      } catch (error) {
        console.error('Error fetching posts:', error);
      }
    };

    fetchPosts();
    return () => { isMounted = false; };
  }, []);

  if (!posts.length) {
    return <div className="w-full py-8 text-center">No posts available</div>;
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

export default Home;
