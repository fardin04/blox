import React,{useEffect, useState} from 'react'
import {Container, PostForm } from '../store/components'
import service from '../appwrite/config'
import { useParams, useNavigate } from 'react-router-dom';

export default function EditPost() {
    const [post, setPost] = useState(null);
    const [loading, setLoading] = useState(true);
    const {slug} = useParams();
    const navigate = useNavigate();

    useEffect(()=>{
        if(slug){
            setLoading(true);
            service.getPost(slug).then((post)=>{
                if(post){
                    setPost(post);
                }
                setLoading(false);
            }).catch(() => {
                setLoading(false);
            })
        }
        else {
            navigate('/all-posts');
        }
    },[slug,navigate])

  if (loading) {
    return (
      <div className='py-8'>
        <Container>
          <div className="text-center">Loading post...</div>
        </Container>
      </div>
    );
  }

  return post ? (
    <div className='py-8'>
        <Container>
            <PostForm post={post} />
        </Container>
    </div>
  ) : (
    <div className='py-8'>
        <Container>
            <div className="text-center text-red-500">Post not found</div>
        </Container>
    </div>
  )
}

