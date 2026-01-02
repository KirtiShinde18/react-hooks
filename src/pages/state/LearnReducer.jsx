import React, { useReducer, useState } from 'react'

const bankReducer = (state,{type, payload}) => {
    switch (type) {
        case "DEPOSITE": return {...state, balance: state.balance + payload} ;
        case "WITHDRAW": return {...state, balance: state.balance - payload} ;
    
        default: return state
    }
}

const LearnReducer = () => {
    //                      👇🏻 initial value
    // useReducer(() => {}, {})
    //            ☝🏻 reducer fn

    const [{balance}, dispatch] = useReducer(bankReducer, {balance : 1000})
    // console.log(state);
    
    const [theme, setTheme] = useState("dark")
  return <>
  <h1>{theme}</h1>
  <button onClick={e => setTheme(pre => pre === "dark" ? "light" : "dark")}>Toggle</button>

  <hr />
  <h1>{balance}</h1>
  <button onClick={e => dispatch({type : "DEPOSITE", payload : 100 })}>deposite</button>
  <button onClick={e => dispatch({type : "DEPOSITE", payload : 500 })}>Withdraw</button>
  </>
}

export default LearnReducer