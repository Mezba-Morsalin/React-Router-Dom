import React from 'react';
import { useLoaderData } from 'react-router';
import User2 from '../User2/User2';

const User = () => {
    const user = useLoaderData();
    console.log(user)
    return (
        <div>
            <h2>User Information</h2>
            {
                user.map(detail => <User2 key={detail.id} detail = {detail}></User2>)
            }
        </div>
    );
};

export default User;