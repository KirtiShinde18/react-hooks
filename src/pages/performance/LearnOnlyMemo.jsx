import React, { useState } from 'react'
import Test from './test'

const LearnOnlyMemo = () => {
    const [brand, setBrand] = useState("dell")
    const [count, setCount] = useState(10)
  return <>
    <div>LearnOnlyMemo</div>
    <h1>{count}</h1>
    <button onClick={e => setCount(pre => pre + 1)}>+1</button>
    <button onClick={e => setBrand(pre => pre === "dell" ? "apple" : "dell")}>Change Brand</button>

    <hr />
    <Test brand = {brand}></Test>
  </>

}

export default LearnOnlyMemo