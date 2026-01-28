import React, { useState, useEffect } from 'react'
 import jobs from './data'
 import Tab from './tab'
 function App() {
  const [index, setIndex] = useState(0)
  
  return(
    <>
     
     
    <h2>tabs project setup</h2>
     {jobs.map((job, idx) => (
  <button key={job.id} onClick={() => setIndex(idx)} className='btn btn-danger mx-4'>
    {job.company}
  </button>
))}
    <Tab {...jobs[index]} />
    </>

  ) 
}

export default App
