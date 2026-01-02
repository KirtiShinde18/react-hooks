import React from 'react'
import useLocal from '../../hooks/useLocal'
import useDynamicForrm from '../../hooks/useDynamicForrm'



const LearnCustomHooks = () => {
    const {add, remove, get} = useLocal()

    const ui = useDynamicForrm([
        { label : "fname", type: "text" },
        { label : "lname", type: "text" },
        { label : "address", type: "textarea" },
        { label : "city", type: "select", option: ["delhi", "mumbai", "pune" ] },
        { label : "gender", type: "radio", option : ["male", "female"] },
        { label : "skills", type: "checkbox", option : ["js", "py", "react", "nextjs"] },
    ])

  return <>
   <div>LearnCustomHooks</div>
    <button onClick={e => add("TEST", ["dell", "hp"])}>add</button>
    <button onClick={e => remove("TEST")}>Delete</button>

    <hr />
    {ui}
  </>
 
}

export default LearnCustomHooks