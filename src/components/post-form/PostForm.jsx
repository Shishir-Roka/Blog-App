import React, { useCallback, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { RTE, Select, Button } from '../index'
import { Input } from "../Input";
import service from '../../appwrite/configuration'
import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'

function PostForm({ post }) {
  const { register, handleSubmit, watch, setValue, control, getValues } = useForm({
    defaultValues: {
      title: post?.title || '',
      slug: post?.slug || '',
      content: post?.content || '',
      status: post?.status || 'active',
    }
  })

  const navigate = useNavigate()
  const userData = useSelector(state => state.auth.userData)

  const onSubmit = async (data) => {
    try {
      if (post) {
        // Update post
        let file = null
        if (data.image && data.image.length > 0) {
          file = await service.uploadFile(data.image[0])
          if (file && post.featureImage) {
            await service.deleteFile(post.featureImage)
          }
        }
        const updatedPost = await service.updatePost(post.$id, {
          ...data,
          featureImage: file ? file.$id : post.featureImage
        })
        if (updatedPost) {
          navigate(`/post/${post.$id}`)
        }
      } else {
        // Create new post
        let fileId = null
        if (data.image && data.image.length > 0) {
          const file = await service.uploadFile(data.image[0])
          fileId = file ? file.$id : null
        }
        const newPost = await service.createPost({
          ...data,
          userID: userData.$id,
          featureImage: fileId,
          authorName: userData.name
        })
        if (newPost) {
          navigate(`/post/${newPost.$id}`)
        }
      }
    } catch (error) {
      console.error('PostForm onSubmit error:', error)
    }
  }

  const slugTransform = useCallback((value) => {
    if (typeof value === 'string') {
      return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
    }
    return ''
  }, [])

  useEffect(() => {
    const subscription = watch((value, { name }) => {
      if (name === 'title') {
        const slug = slugTransform(value.title)
        setValue('slug', slug, { shouldValidate: true })
      }
    })
    return () => subscription.unsubscribe()
  }, [watch, slugTransform, setValue])

  return (
    <div className="min-h-screen  from-slate-50 to-blue-50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
            {post ? 'Edit Post' : 'Create New Post'}
          </h1>
          <p className="text-gray-600 text-lg">
            {post ? 'Update your existing post' : 'Share your thoughts with the world'}
          </p>
        </div>

        {/* Main Form Container */}
        <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-0">
            
            {/* Left Column - Main Content */}
            <div className="lg:col-span-2 p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-gray-200">
              <div className="space-y-6">
                {/* Title Input */}
                <div className="group">
                  <Input
                    label="Title"
                    placeholder="Enter your post title..."
                    className="transition-all duration-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent border-gray-300 rounded-lg text-lg font-medium"
                    {...register("title", { required: true })}
                  />
                </div>

                {/* Slug Input */}
                <div className="group">
                  <Input
                    label="Slug"
                    placeholder="post-url-slug"
                    className="transition-all duration-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent border-gray-300 rounded-lg font-mono text-sm bg-gray-50"
                    
                    {...register("slug", { required: true })}
                    onInput={(e) => {
                      setValue("slug", slugTransform(e.currentTarget.value), { shouldValidate: true });
                    }}
                  />
                  <p className="text-xs text-gray-500 mt-1 ml-1">
                    URL-friendly version of your title
                  </p>
                </div>

                {/* Content Editor */}
                <div className="group">
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Content
                  </label>
                  <div className="border border-gray-300 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-transparent transition-all duration-200">
                    <RTE 
                      name="content" 
                      control={control} 
                      defaultValue={getValues("content")}
                      className="min-h-[400px]"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Sidebar */}
            <div className="p-6 sm:p-8 bg-gray-50/50">
              <div className="space-y-6">
                
                {/* Featured Image Section */}
                <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                    <svg className="w-5 h-5 mr-2 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    Featured Image
                  </h3>
                  
                  {post && post.featureImage && (
                    <div className="mb-4">
                      <img
                        src={service.getFileURL(post.featureImage)}
                        alt={post.title}
                        className="w-full h-32 sm:h-40 object-cover rounded-lg border-2 border-gray-200 shadow-sm"
                      />
                      <p className="text-xs text-gray-500 mt-2 text-center">
                        Current featured image
                      </p>
                    </div>
                  )}
                  
                  <Input
                    label={post ? "Replace Image" : "Upload Image"}
                    type="file"
                    className="file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 file:cursor-pointer cursor-pointer"
                    accept="image/png, image/jpg, image/jpeg, image/gif"
                    {...register("image", { required: !post })}
                  />
                  <p className="text-xs text-gray-500 mt-2">
                    Supported formats: PNG, JPG, JPEG, GIF
                  </p>
                </div>

                {/* Status Selection */}
                <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                    <svg className="w-5 h-5 mr-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Publication Status
                  </h3>
                  <Select
                    options={[
                      { value: 'active', label: 'Active (Published)' },
                      { value: 'inactive', label: 'Inactive (Draft)' }
                    ]}
                    className="w-full rounded-lg border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    {...register("status", { required: true })}
                  />
                </div>

                {/* Action Buttons */}
                <div className="space-y-3">
                  <Button 
                    type="submit" 
                    className={`w-full py-3 px-6 rounded-xl font-semibold text-white transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-lg ${
                      post 
                        ? 'bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 shadow-green-200' 
                        : 'bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 shadow-blue-200'
                    }`}
                  >
                    {post ? (
                      <span className="flex items-center justify-center">
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                        </svg>
                        Update Post
                      </span>
                    ) : (
                      <span className="flex items-center justify-center">
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        Publish Post
                      </span>
                    )}
                  </Button>
                  
                  {/* Save as Draft Button for new posts */}
                  {!post && (
                    <Button 
                      type="button"
                      onClick={() => {
                        setValue('status', 'inactive')
                        handleSubmit(onSubmit)()
                      }}
                      className="w-full py-3 px-6 rounded-xl font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 border border-gray-300 transition-all duration-200 transform hover:scale-105 active:scale-95"
                    >
                      <span className="flex items-center justify-center">
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3-3m0 0l-3 3m3-3v12" />
                        </svg>
                        Save as Draft
                      </span>
                    </Button>
                  )}
                </div>

                {/* Help Text */}
                <div className="text-xs text-gray-500 bg-blue-50 rounded-lg p-3 border border-blue-100">
                  <p className="font-medium text-blue-700 mb-1">💡 Quick Tips:</p>
                  <ul className="space-y-1 text-blue-600">
                    <li>• Use a compelling title to attract readers</li>
                    <li>• Add a featured image for better engagement</li>
                    <li>• The slug will be auto-generated from your title</li>
                    <li>• Save as draft to preview before publishing</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}
export default PostForm
