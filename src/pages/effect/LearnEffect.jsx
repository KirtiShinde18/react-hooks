import React, { useEffect, useState } from 'react'

const LearnEffect = () => {

    
    //                           👇🏻 preserve the value in re- render 
    const [theme, setTheme] = useState("dark")
    const [count, setCount] = useState(10)
    
    useEffect(() => {
        //  mount and if change in depencency array variable (Second)
        console.log("Effect"); // unnessesary render vachavane

        return () => { 
            // unmount and if change in dependancy array variable (first )
            console.log("Cleanup");
            
        } // 👈🏻 cleanup function

    }, [count]) 

  return <>
    <h1>{theme}</h1>
    <h1>{count}</h1>
    <button onClick={e => setTheme(pre => pre === "dark" ? "light" : "dark")} className='me-2'>Toggle</button>
    <button onClick={e => setCount(pre => pre + 1 )}>+1</button>
  </>
}

export default LearnEffect