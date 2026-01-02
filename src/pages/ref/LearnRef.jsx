import React, { useEffect, useRef, useState } from 'react'

const LearnRef = () => {
    const [fname, setFname] = useState("")
    const x = useRef() // dom access, avoid re-render
    // console.log(x);
    
    const handleSubmit = e => {
        console.log(x.current.value);
        console.log(fname);
        
    }

    console.log("Re-Render");

    //formik              => state
    // react-hook-form    => ref
    
    useEffect(() => {
        console.log(x.current);
        
    }, [])
  return <>
  <input type="text" ref={x} />
  <input type="text" onChange={e => setFname(e.target.value)}/>

  <button onClick={handleSubmit}>click</button>
  </>
}

export default LearnRef