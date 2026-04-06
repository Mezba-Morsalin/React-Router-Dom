import React from 'react';
import { NavLink } from 'react-router';

const Footer = () => {
    return (
        <div>
            <h1>React Footer</h1>
            <NavLink>Terms and Conditions</NavLink>
            <NavLink>Privacy Policy</NavLink>
        </div>
    );
};

export default Footer;