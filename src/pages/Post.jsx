import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import service from "../appwrite/config";
import Button from "../store/components/Button";
import Container from "../store/components/containers/Container";
import parse from "html-react-parser";
import { useSelector } from "react-redux";

export default function Post() {
    const [post, setPost] = useState(null);
    const { slug } = useParams();
    const navigate = useNavigate();

    const userData = useSelector((state) => state.auth.userData);

    const isAuthor = post && userData ? post.userId === userData.$id : false;

    useEffect(() => {
        if (slug) {
            service.getPost(slug).then((post) => {
                if (post) setPost(post);
                else navigate("/");
            });
        } else navigate("/");
    }, [slug, navigate]);

    const deletePost = () => {
        service.deletePost(post.$id).then((status) => {
            if (status) {
                service.deleteFile(post.featuredPhoto);
                navigate("/");
            }
        });
    };

    return post ? (
        <div className="py-8">
            <Container>
                <div className="w-full flex justify-center mb-4 relative border rounded-xl p-2">
                    {post.featuredPhoto ? (
                        <img
                            src={service.getFileView(post.featuredPhoto)}
                            alt={post.title}
                            className="rounded-xl max-w-full h-auto"
                            style={{ maxHeight: '400px', objectFit: 'contain' }}
                            onError={(e) => {
                                e.target.src = service.getFilePreview(post.featuredPhoto);
                                e.target.onError = () => {
                                    e.target.style.display = 'none';
                                    e.target.parentElement.innerHTML = `
                                        <div class="w-full h-64 bg-gray-300 rounded-xl flex items-center justify-center">
                                            <span class="text-gray-500">Image failed to load</span>
                                        </div>
                                    `;
                                };
                            }}
                        />
                    ) : (
                        <div className="w-full h-64 bg-gray-300 rounded-xl flex items-center justify-center">
                            <span className="text-gray-500">No Image Available</span>
                        </div>
                    )}

                    {isAuthor && (
                        <div className="absolute right-6 top-5">
                            <Link to={`/edit-post/${post.slug}`}>
                                <Button 
                                    bgColor="bg-green-500" 
                                    className="mr-3"
                                >
                                    Edit
                                </Button>
                            </Link>
                            <Button bgColor="bg-red-500" onClick={deletePost}>
                                Delete
                            </Button>
                        </div>
                    )}
                </div>
                <div className="w-full mb-6">
                    <h1 className="text-2xl font-bold">{post.title}</h1>
                </div>
                <div className="browser-css">
                    {parse(post.content)}
                    </div>
            </Container>
        </div>
    ) : null;
}

