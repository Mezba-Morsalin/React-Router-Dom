import React, { Suspense, useState } from 'react';
import { Link } from 'react-router';
import UserDetails2 from '../UserDetails2/UserDetails2';

const User2 = ({detail}) => {
    const {id, name, email, phone} = detail;
    const [showInfo, setShowInfo] = useState(false);

    const userPromise = fetch(`https://jsonplaceholder.typicode.com/users/${id}`).then(res => res.json())
    const design = {
        border : '2px solid gold',
        borderRadius : '20px',
        padding : '14px',
        marginTop : '12px'
    }
    return (
        <div style={design}>
            <h3>{name}</h3>
            <p>Email Address : {email}</p>
            <p>Number {phone}</p>
            <Link to = {`/users/${id}`}>Show Details</Link>
            <button onClick={() => setShowInfo(!showInfo)}>{showInfo ? "Hide": "Show"} Info</button>
            {
                showInfo && <Suspense fallback = {<h2>Loading...</h2>}>
                    <UserDetails2 userPromise = {userPromise}></UserDetails2>
                </Suspense>
            }
        </div>
    );
};

export default User2;