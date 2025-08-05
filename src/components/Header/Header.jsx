import React, { act } from 'react'
import { Container, Logo, LogoutBtn } from '../index'
import { useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'


function Header() {
  const { authStatus } = useSelector((state) => state.auth.status)
  const navigate = useNavigate();

  const navItem = [
    {
      name: "Home",
      slug: "/",
      active: true
    },
    {
      name: "Login",
      slug: "/login",
      active: !authStatus,
    },
    {
      name: "Signup",
      slug: "/signup",
      active: !authStatus,
    },
    {
      name: "All Posts",
      slug: "/posts",
      active: authStatus

    }

  ]

  return (
    <header className='bg-white shadow-md py-4'>
      <Container>
        <nav>
          <div>
            <Link to="/">
              <Logo />
            </Link>
          </div>
          <ul>
            {
              navItem.map((item) => {
                if (item.active) {
                  return (
                <li key={item.name}>
                  <button 
                onClick={()=>{
                    navigate(item.slug)
                }}

                  >{item.name}</button>
                </li>
            )
                }
                else {
                  return null
                }
              }
              )
            }
            {authStatus && (
              <li>
                <LogoutBtn />
              </li>
            )}
          </ul>


        </nav>
      </Container>

    </header>
  )
}

export default Header
