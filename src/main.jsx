import React, { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Provider } from 'react-redux'
import store from './store/store'
import Login from './pages/Login.jsx'
import AuthLayout from './store/components/AuthLayout.jsx'
import { RouterProvider, createBrowserRouter } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Signup from './pages/Signup.jsx'
import Post from './pages/Post.jsx'
import AllPosts from './pages/AllPosts.jsx'
import EditPost from './pages/EditPost.jsx'
import AddPost from './pages/AddPost.jsx'

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <div>Page not found</div>,
    children: [
      {
        index: true,
        element: <Home />
      },
      {
        element: <AuthLayout authentication={false} />,
        children: [
          {
            path: "login",
            element: <Login />
          },
          {
            path: "signup",
            element: <Signup />
          }
        ]
      },
      {
        element: <AuthLayout authentication={true} />,
        children: [
          {
            path: "all-posts",
            element: <AllPosts />
          },
          {
            path: "add-post",
            element: <AddPost />
          },
          {
            path: "edit-post/:slug",
            element: <EditPost />
          },
          {
            path: "post/:slug",
            element: <Post />
          }
        ]
      }
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </StrictMode>
)
