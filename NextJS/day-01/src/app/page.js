"use client";//this line is used to indicate
// that this component should be rendered on the 
// client side in Next.js 13 and above. It allows the use
//  of React hooks like useState, which are not available 
// in server components.
import React, { useState } from 'react'

const page = () => {
  const [num,setnum] = useState(0)
  return (
    <div className='text-2xl'>
      
      <h1>Welcome to the Home Page</h1>
      <h2>Value of A is {num}</h2>
      <button onClick={() => setnum(num + 1)}>Increase</button>
    </div>
  )
}

export default page