import React from 'react'
import { Container, Logo, LogoutButton } from '../index'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'

function Header() {
  const authStatus = useSelector((state) => state.auth.status)
  const navigate = useNavigate()
  const navItems = [
    {
      name: 'Home',
      slug: '/',
      isActive: true
    },
    {
      name: 'Add Post',
      slug: '/add-post',
      isActive: authStatus
    },
    {
      name: 'About Us',
      slug: '/about',
      isActive: false
    },
   
    {
      name: 'Login',
      slug: '/login',
      isActive: !authStatus
    },
    {
      name: 'Sign Up',
      slug: '/signup',
      isActive: !authStatus
    },
    {
      name: 'All Posts',
      slug: '/all-posts',
      isActive: authStatus
    }
  ]

  return (
    <header className='py-3 shadow-md bg-white sticky top-0 z-50'>
      <Container>
        <nav className='flex items-center'>
          <div className='mr-4'>
            <Link to='/'>
              <Logo width='70px' />
            </Link>
          </div>
          <ul className='flex ml-auto space-x-1'>
            {navItems.map((item) =>
              item.isActive ? (
                <li key={item.name}>
                  <button
                    onClick={() => navigate(item.slug)}
                    className='inline-block px-4 py-2 text-sm font-medium text-gray-700 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors duration-200'
                  >
                    {item.name}
                  </button>
                </li>
              ) : null
            )}
            {authStatus && (
              <li>
                <LogoutButton className="ml-2" />
              </li>
            )}
          </ul>
        </nav>
      </Container>
    </header>
  )
}

export default Header
