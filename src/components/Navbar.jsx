import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return <>
  <nav className="navbar navbar-expand-lg bg-dark navbar-dark">
    <div className="container">
      <Link to = "/" className="navbar-brand">React Hooks</Link>
      <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup">
        <span className="navbar-toggler-icon"></span>
      </button>
      <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
        <div className="navbar-nav">
          <Link to = "/" className="nav-link active">State</Link>
          <Link to = "/effect" className="nav-link">Effect</Link>
          <Link to = "/context" className="nav-link">Context</Link>
          <Link to = "/child" className="nav-link">Child Components</Link>
          <Link to = "/memo" className="nav-link"> use Memo</Link>
          <Link to = "/onlymemo" className="nav-link"> OnlyMemo</Link>
          <Link to = "/ref" className="nav-link"> Ref</Link>
          <Link to = "/dropbox" className="nav-link"> Dropbox</Link>
          <Link to = "/reducer" className="nav-link"> State Reducer</Link>
          <Link to = "/practice" className="nav-link"> PracticeReducer</Link>
          <Link to = "/custom-hook-rule" className="nav-link"> Custom Hooks Rule</Link>
          <Link to = "/custom" className="nav-link"> Custom Hooks</Link>
          <Link to = "/login" className="nav-link">Login</Link>
        </div>
      </div>
    </div>
  </nav>
  </>
}

export default Navbar