import React from 'react'
import { useParams } from 'react-router-dom'
const User = () => {
    const {id}=useParams()
    
  return (
    <div className='bg-amber-300 text-black px-5'>
      User:{id}
    </div>
  )
}

export default User
