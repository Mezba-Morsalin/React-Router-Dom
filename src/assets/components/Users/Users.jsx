import React, { use } from 'react';

const Users = ({userPromise}) => {
    const finalPromise = use(userPromise);
    console.log(finalPromise)
    return (
        <div>
            <h2>React Users Platform</h2>
        </div>
    );
};

export default Users;