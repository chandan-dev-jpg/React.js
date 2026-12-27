import React, { useEffect, useState } from 'react'
import { useLoaderData } from 'react-router-dom'
const Github = () => {
    const Data= userLoaderData()

    // const [Data, setData] = useState([])
    // useEffect(() => {
    // fetch('https://api.github.com/users/chandan-dev-jpg')
    // .then((response)=>response.json())
    // .then(Data=>
    // {
    //     console.log(Data)
    //     setData(Data)
    // }
    // )
    // }, [])
    
  return (
    <div className='text-center m-4 p-4 bg-gray-500 text-white'>
      Github Followers : {Data.followers}
      <img src={Data.avatar_url} alt="Git Picture" width={300}  />
    </div>
  )
}

export default Github


export const githubInfoLoader= async ()=>
{
  const response =fetch('https://api.github.com/users/chandan-dev-jpg')
    return response.json() 
}