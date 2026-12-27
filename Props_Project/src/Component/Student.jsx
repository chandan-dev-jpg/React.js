import React from 'react'

const Student = (props) => {
  return (
    <>
      <div className='p-3 border-black m-4  bg-black  text-white gap-2'>
<h1>Student Details</h1>
<h2>Name: {props.name}</h2>
<h2>Age:{props.age}</h2>
<h2>Course:{props.course}</h2>
<h2>College:{props.college}</h2>
      </div>
    </>
  )
}

export default Student
