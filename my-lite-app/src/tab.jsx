import React from 'react'

export default function Tab({id, order, title, dates, duties, company}) {
  return (
     <>
     
      <h1>{title}</h1>
      
      <h4>{dates}</h4>
       {duties.map((duty, index)=> (
        <p key={index} >{duty}</p>
       ))}
     </>
  )
}
