import React from 'react'
import { Link } from 'react-router-dom'
import service from '../../appwrite/config'


function PostCard({post}) {
  return (
    <Link to={`/post/${post.slug}`}>
        <div className='w-full bg-gray-100 rounded-xl p-4'>
            <div className='w-full justify-center mb-4'>
                {post.featuredPhoto ? (
                  <img 
                    src={service.getFileView(post.featuredPhoto)} 
                    alt={post.title} 
                    className='rounded-xl w-full h-48 object-cover' 
                    onError={(e) => {
                      e.target.src = service.getFilePreview(post.featuredPhoto);
                      e.target.onError = () => {
                        e.target.style.border = '2px solid red';
                        e.target.alt = 'Image failed to load';
                      };
                    }}
                  />
                ) : (
                  <div className="w-full h-48 bg-gray-300 rounded-xl flex items-center justify-center">
                    <span className="text-gray-500">No Image</span>
                  </div>
                )}
            </div>
            <h2>{post.title}</h2>
        </div>
    </Link>
  )
}

export default PostCard
