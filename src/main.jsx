import { StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";
import Root from './assets/components/Root/Root.jsx';
import Home from './assets/components/Home/Home.jsx';
import About from './assets/components/About/About.jsx';
import Blog from './assets/components/Blog/Blog.jsx';
import Contact from './assets/components/Contact/Contact.jsx';
import User from './assets/components/User/User.jsx';
import Users from './assets/components/Users/Users.jsx';
import UserDetails from './assets/components/UserDetails/UserDetails.jsx';
import Posts from './assets/components/Posts/Posts.jsx';
import PostDetail from './assets/components/PostDetail/PostDetail.jsx';

const userPromise = fetch('https://jsonplaceholder.typicode.com/users').then(res => res.json());

const router = createBrowserRouter([
  {
    path: "/",
    Component : Root,
    children : [
    {
      index : true, Component : Home
    },
    {
      path : "about", Component : About
    },
    {
      path : "blog", Component : Blog
    },
    {
      path : "contact", Component : Contact
    },
    {
      path : "user" ,loader : ()=> fetch('https://jsonplaceholder.typicode.com/users'), Component :User
    },
    {
      path :'users', element : <Suspense fallback = {<span>Data Loading</span>}>
        <Users userPromise = {userPromise}></Users>
      </Suspense>
    },
    {
      path :'users/:userId',
      loader : ({params}) => fetch(`https://jsonplaceholder.typicode.com/users/${params.userId}`),
      Component : UserDetails
    },
    {
      path : 'posts',
      loader : () => fetch(`https://jsonplaceholder.typicode.com/posts/`),
      Component : Posts,
    },
    {
      path : 'posts/:postId',
      loader : ({params}) => fetch(`https://jsonplaceholder.typicode.com/posts/${params.postId}`),
      Component : PostDetail
    }
  ]
  },
  {
    path : "about",
    element : <div>About React Page</div>
  },
  {
    path : "app",
    Component : App,
  },
  {
    path : '*',
    element : <h1>মেজবাহ ভাই বলেছেন এই নামে কিছুই নেই দ্বিতীয়বার করলে গালে চটকোনা খাবেন</h1>
  }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)
