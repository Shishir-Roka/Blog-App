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
          featureImage: fileId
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
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-wrap">
      <div className="w-2/3 px-2">
        <Input
          label="Title :"
          placeholder="Title"
          className="mb-4"
          {...register("title", { required: true })}
        />
        <Input
          label="Slug :"
          placeholder="Slug"
          className="mb-4"
          {...register("slug", { required: true })}
          onInput={(e) => {
            setValue("slug", slugTransform(e.currentTarget.value), { shouldValidate: true });
          }}
        />
        <RTE label="Content :" name="content" control={control} defaultValue={getValues("content")} />
      </div>
      <div className="w-1/3 px-2">
        <Input
          label="Featured Image :"
          type="file"
          className="mb-4"
          accept="image/png, image/jpg, image/jpeg, image/gif"
          {...register("image", { required: !post })}
        />
        {post && (
          <div className="w-full mb-4">
            <img
              src={service.getFilePreview(post.featureImage)}
              alt={post.title}
              className="rounded-lg"
            />
          </div>
        )}
        <Select
          options={[
            { value: 'active', label: 'Active' },
            { value: 'inactive', label: 'Inactive' }
          ]}
          label="Status"
          className="mb-4"
          {...register("status", { required: true })}
        />
        <Button type="submit" bgColor={post ? "bg-green-500" : undefined} className="w-full">
          {post ? "Update" : "Submit"}
        </Button>
      </div>
    </form>
  )
}

export default PostForm
