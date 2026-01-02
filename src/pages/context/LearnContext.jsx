import React, { createContext, useContext } from 'react'

const BrandContext = createContext()

const LearnContext = () => {
  const brand = "dell"
  const user = {name : "ross" , age : 20}



  return <BrandContext.Provider value = {brand}>
  <div>LearnContext</div>
  <hr />
  <Child user={user}>
    <h1>helloooooo</h1>
  </Child>
  </BrandContext.Provider>
}

const Child = ({user, children}) => {
  return <>
  <div>Child</div>
  {children}
  <hr />
  <GrandChild user={user}></GrandChild>
  <hr />
  </>
}

const GrandChild = ({user}) => {
  const x = useContext(BrandContext)
  return <>
  <div>GrandChild</div>
  <p>Name: {user.name}</p>
  <p>Name: {user.age}</p>
  <p>Brand: {x}</p>
  </>
}

export default LearnContext