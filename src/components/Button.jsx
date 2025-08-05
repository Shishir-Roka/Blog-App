import React from 'react'

function Button({children, type="button"}) {
  return (
      <button className='bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600' type={type}>
        {children}
      </button>
  )
}

export default Button
