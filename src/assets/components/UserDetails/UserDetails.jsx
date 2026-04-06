import React from 'react';
import { useLoaderData } from 'react-router';

const UserDetails = () => {
    const user = useLoaderData()
    const {name, phone, email, website} = user
    return (
        <div>
            <h2>User Information are Here</h2>
            <p>{name}</p>
            <p>{email}</p>
            <p>{website}</p>
            <p>{phone}</p>
        </div>
    );
};

export default UserDetails;