import React, { useState, useEffect } from 'react'
import service from '../appwrite/config'
import { Container, PostCard } from '../store/components'

export default function Home() {
    const [posts, setPosts] = useState([])
    useEffect(() => {
        service.getPosts().then((posts) => {
            if (posts) {
                setPosts(posts.documents)
            }
        })
    }, [])

    if (posts.length === 0) {
        return (
            <div className="w-full py-16 text-center">
                <div className="text-2xl font-medium text-gray-600">No posts available</div>
                <p className="mt-2 text-gray-500">Create your first post to get started!</p>
            </div>
        )
    }

    return (
        <div className="w-full py-8 bg-gradient-to-b from-gray-50 to-white">
            <Container>
                <h1 className="text-3xl font-bold text-gray-800 mb-8">Latest Posts</h1>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {posts.map((post) => (
                        <div key={post.$id} className="hover:scale-[1.02] transition-transform duration-200">
                            <PostCard post={post} />
                        </div>
                    ))}
                </div>
            </Container>
        </div>
    )
}

