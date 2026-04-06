import React from 'react';
import { Link, useNavigate } from 'react-router';

const Post = ({post}) => {
    const {id, title} = post;
    const navigate = useNavigate();
    const handleNavigate = () => {
        navigate('/')
    }
    return (
        <div style={{
            border : '2px solid red',
            borderRadius : '20px',
            padding : '15px',
            marginTop : '12px'
        }}>
            <h3>{title}</h3>
            <Link to={`/posts/${id}`}>View Post</Link>
            <Link onClick={handleNavigate}>Back To Home</Link>
        </div>
    );
};

export default Post;