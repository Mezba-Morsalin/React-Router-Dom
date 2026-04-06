import React from 'react';
import { useLoaderData } from 'react-router';
import Post from './Post';

const Posts = () => {
    const posts = useLoaderData()
    return (
        <div>
            <h2>All Post From Here</h2>
            <p>All Post {posts.length}</p>
            {
                posts.map(post => <Post key={post.id} post ={post}></Post>)
            }
        </div>
    );
};

export default Posts;