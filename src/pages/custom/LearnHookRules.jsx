// Functional Components
// Class Compnents 2019

import React, { useEffect, useState } from 'react'

const LearnHookRules = () => {
    const [theme, setTheme] = useState("dark")
    
    // Hook Rule 
    // 1 only available in functional components
    // 2 top level functional components
    // 3 No Conditional rendering 

    const handleClick = () => {
        const [count, setCount] = useState(10)
        // ❌  Only available in Top Level Function
    }

    if(theme === "light") {
        return <h1>hello</h1>
    }else{
        useEffect(() => {
            console.log("effect");
            
        }, [])
        // ❌ no conditional rendering
        
    }

  return <>
    <div>LearnHookRules</div>
    {/* <h1>{count}</h1> */}
    <h1>{theme}</h1>
    <button onClick={e => setTheme(pre => pre === "dark" ? "light" : "dark")}> Toggle </button>
  </>
}

export default LearnHookRules