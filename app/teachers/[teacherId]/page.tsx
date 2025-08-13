import React from 'react'

export default function Page({params}:{params:{teacherId: string}}) {
    const {teacherId} = params
  return (
    <div>
      <h1 className='text-2xl text-center'>
        Hello {teacherId}
      </h1>
      <hr />
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis tempore similique amet esse, modi facere rem cumque. Commodi fugiat nesciunt sed amet ducimus deserunt, unde aut molestiae laboriosam minima voluptatum!</p>
    </div>
  )
}
