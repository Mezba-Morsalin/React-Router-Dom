import React from 'react';
import { Link, useLoaderData, useNavigate } from 'react-router';

const PostDetail = () => {
    const post = useLoaderData();
    const navigate = useNavigate();
    const handleNavigate = () => {
        navigate(-1)
    }
    return (
        <div style={{
            border : '2px solid green',
            borderRadius : '20px',
            padding : '15px',
            marginTop : '12px'
        }}>
            <h3>{post.title}</h3>
            <p>{post.body}</p>
            <Link onClick={handleNavigate}>Go Back</Link>
        </div>
    );
};

export default PostDetail;