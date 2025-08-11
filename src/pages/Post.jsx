import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import service from "../appwrite/configuration";
import { Button, Container } from "../components";
import parse from "html-react-parser";
import { useSelector } from "react-redux";

export default function Post() {
    const [post, setPost] = useState(null);
    const { slug } = useParams();
    const navigate = useNavigate();

    const userData = useSelector((state) => state.auth.userData);

    const [isAuthor, setIsAuthor] = useState(false);

    useEffect(() => {
        if (slug) {
            service.getPost(slug).then((post) => {
                if (post){ 
                    setPost(post);
                    const  Author = post && userData ? post.userID === userData.$id : false;
                    setIsAuthor(Author);
                }
                else navigate("/");
            });
        } else navigate("/");
    }, [slug, navigate]);

    const deletePost = () => {
        
        service.deletePost(post.$id).then((status) => {
            if (status) {
                service.deleteFile(post.$id).then(() => {
                    navigate("/all-posts")  
                }).catch((error) => {
                    console.error("Error deleting file:", error);

                navigate("/");})
            }
        })
    };

    return post ? (
        <article className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50">
            {/* Hero Section with Featured Image */}
            <div className="relative">
                {/* Featured Image Container */}
                <div className="relative h-[50vh] sm:h-[60vh] lg:h-[70vh] overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent z-10"></div>
                    <img
                        src={service.getFileURL(post.featureImage)}
                        alt={post.title}
                        className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                    />
                    
                    {/* Author Actions Overlay */}
                    {isAuthor && (
                        <div className="absolute top-6 right-6 z-20 flex gap-3">
                            <Link to={`/edit-post/${post.$id}`}>
                                <button className="bg-white/90 hover:bg-white text-gray-800 border-0 shadow-lg backdrop-blur-sm transition-all duration-200 hover:scale-105 px-6 py-2.5 rounded-full font-medium flex items-center gap-2">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                    </svg>
                                    Edit
                                </button>
                            </Link>
                            <button 
                                onClick={deletePost}
                                className="bg-red-500/90 hover:bg-red-600 text-white border-0 shadow-lg backdrop-blur-sm transition-all duration-200 hover:scale-105 px-6 py-2.5 rounded-full font-medium flex items-center gap-2"
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                </svg>
                                Delete
                            </button>
                        </div>
                    )}

                    {/* Title Overlay */}
                    <div className="absolute bottom-0 left-0 right-0 z-20 p-6 sm:p-8 lg:p-12">
                        <Container>
                            <div className="max-w-4xl">
                                <h1 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-white mb-4 leading-tight drop-shadow-2xl">
                                    {post.title}
                                </h1>
                                <div className="flex items-center gap-4 text-white/90">
                                    <div className="flex items-center gap-2">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                        </svg>
                                        <span className="font-medium">{post.authorName}</span>
                                    </div>
                                    <div className="w-1 h-1 rounded-full bg-white/60"></div>
                                    <div className="flex items-center gap-2">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                        <span>5 min read</span>
                                    </div>
                                    <div className="w-1 h-1 rounded-full bg-white/60"></div>
                                    <div className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider ${
                                        post.status === 'active' 
                                            ? 'bg-green-500/20 text-green-300 border border-green-400/30' 
                                            : 'bg-yellow-500/20 text-yellow-300 border border-yellow-400/30'
                                    }`}>
                                        {post.status === 'active' ? 'Published' : 'Draft'}
                                    </div>
                                </div>
                            </div>
                        </Container>
                    </div>
                </div>
            </div>

            {/* Content Section */}
            <div className="relative -mt-16 z-30">
                <Container>
                    <div className="max-w-4xl mx-auto">
                        {/* Content Card */}
                        <div className="bg-white rounded-t-3xl shadow-2xl border border-gray-200 overflow-hidden">
                            {/* Content Body */}
                            <div className="px-6 sm:px-8 lg:px-12 py-8 sm:py-12">
                                <div className="prose prose-lg sm:prose-xl max-w-none 
                                             prose-headings:text-gray-900 prose-headings:font-bold prose-headings:tracking-tight
                                             prose-h1:text-4xl prose-h1:mb-8 prose-h1:leading-tight
                                             prose-h2:text-3xl prose-h2:mt-12 prose-h2:mb-6 prose-h2:border-b prose-h2:border-gray-200 prose-h2:pb-3
                                             prose-h3:text-2xl prose-h3:mt-10 prose-h3:mb-4
                                             prose-p:text-gray-700 prose-p:leading-relaxed prose-p:mb-6
                                             prose-a:text-blue-600 prose-a:no-underline hover:prose-a:text-blue-800 hover:prose-a:underline
                                             prose-strong:text-gray-900 prose-strong:font-semibold
                                             prose-ul:my-6 prose-ol:my-6
                                             prose-li:my-2 prose-li:text-gray-700
                                             prose-blockquote:border-l-4 prose-blockquote:border-blue-500 prose-blockquote:bg-blue-50 
                                             prose-blockquote:py-4 prose-blockquote:px-6 prose-blockquote:my-8 prose-blockquote:rounded-r-lg
                                             prose-blockquote:text-blue-900 prose-blockquote:font-medium
                                             prose-code:bg-gray-100 prose-code:px-2 prose-code:py-1 prose-code:rounded prose-code:text-sm
                                             prose-pre:bg-gray-900 prose-pre:text-gray-100 prose-pre:rounded-lg prose-pre:p-6
                                             prose-img:rounded-xl prose-img:shadow-lg prose-img:my-8
                                             prose-hr:border-gray-300 prose-hr:my-12">
                                    {parse(post.content)}
                                </div>
                            </div>
                            
                            {/* Footer Section */}
                            <div className="bg-gray-50 px-6 sm:px-8 lg:px-12 py-8 border-t border-gray-200">
                                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg">
                                            A
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-gray-900">{post.authorName}</h3>
                                            <p className="text-gray-600 text-sm">Published this amazing content</p>
                                        </div>
                                    </div>
                                    
                                    <div className="flex items-center gap-3">
                                        <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors duration-200 text-sm font-medium">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                            </svg>
                                            Like
                                        </button>
                                        <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors duration-200 text-sm font-medium">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                                            </svg>
                                            Share
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        {/* Back to Home Button */}
                        <div className="text-center mt-12 mb-8">
                            <button 
                                onClick={() => navigate('/')}
                                className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                                </svg>
                                Back to All Posts
                            </button>
                        </div>
                    </div>
                </Container>
            </div>
        </article>
    ) : null;
}