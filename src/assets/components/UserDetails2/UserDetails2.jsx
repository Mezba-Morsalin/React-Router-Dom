import React, { use } from 'react';

const UserDetails2 = ({userPromise}) => {
    const {name, phone} = use(userPromise)
    return (
        <div>
            <h3>{name}</h3>
            <p>{phone}</p>
        </div>
    );
};

export default UserDetails2;