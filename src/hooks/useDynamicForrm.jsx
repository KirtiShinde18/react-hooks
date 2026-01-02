import React from 'react'

//                          👇🏻 array of object 
const useDynamicForrm = (config) => {
    const handleui = (item) => { 
        switch (item.type) {
            case "number" :
            case "email" :
            case "password" :
            case "date" :
            case "color" :
            case "time" :
 
            // =============================== text =============================
            case "text": return <div>
                <input 
                    
                    type={item.type} 
                    placeholder={`Enter ${item.label}`}
                    {...item}
                />
                <div className='invalid-feedback'>{item.error}</div>
            </div> 

            // =============================== textarea =============================
            case "textarea": return <div>
                <textarea className='form-control' placeholder={`Enter ${item.label}`}></textarea>
            </div>

            // =============================== select =============================
            case "select": return <div>
                <select className='form-control'>
                    <option value="">Choose {item.label}</option>
                    {item.option.map(op => <option value={op}>{op}</option> )}
                </select>
            </div>

            // =============================== Checkbox =============================
            case "checkbox": 

            // =============================== radio =============================
            case "radio": return <div>
                {item.option.map(op => <div>
                    <input type={item.type} name={item.label} id={op}/>
                    <label htmlFor={op}> {op} </label>
                </div> )}
            </div>

           
        
            default:  return;
        }
    }
    const ui = config.map(item => handleui(item)  )
    return ui
}

export default useDynamicForrm