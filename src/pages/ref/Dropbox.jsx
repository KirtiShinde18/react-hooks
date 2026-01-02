import React, { useRef, useState } from 'react'

const Dropbox = () => {
    const drop = useRef()

    const fancyCheckbox = useRef()
    const [isChecked, setIsChecked] = useState(false)

    const handelClick = () => {
        drop.current.click()
    }

  return <>

  <div className="container">

  {/* ==================================== ref input type file  ============================== */}
  <input type="file" ref={drop} className='d-none'/>

  <div className='alert alert-primary my-3' onClick={handelClick}> 

    <div style={{
      height: "100px", 
      border: "2px dashed red",
      borderRadius: "10px",
      margin : "20px 0"
      }}> 
    </div>

  </div>

  {/* ==================================== ref Input type CheckBox ============================== */}
  <input type="checkbox" className='d-none' ref={fancyCheckbox} />
  <div 
    onClick={e => {
         fancyCheckbox.current.checked = !fancyCheckbox.current.checked 
         setIsChecked(fancyCheckbox.current.checked)
    }}
    className='alert alert-success '
    style={{ width : "70px",  height: "50px"}}> 
    {/* OFF  */}
    {isChecked ? "ON" : "OFF"}
    </div>

  </div>
  </>
}

export default Dropbox