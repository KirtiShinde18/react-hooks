import { useFormik } from 'formik'
import * as yup from "yup"
import React, { useReducer } from 'react'
import clsx from 'clsx'

const todoReducer = (state, {type, payload}) => {
    switch (type) {
        //                                                          👇🏻 in payload => array
        case "ADD_TODO": return {...state, NOTES: [...state.NOTES, payload]} ;
        case "UPDATE_TODO": return;
        case "DELETE_TODO": return {...state, NOTES: state.NOTES.filter(item => item.id !== payload )};
    
        default: return state;
    }
}

const PracticeReducer = () => {
    // usereducere return => array 

    const [ { NOTES }, dispatch ] = useReducer(todoReducer, { NOTES : []})

    // srfmk 
      const formik = useFormik({
            initialValues: {
                task: "Learn HTML",
                desc: " fake desc",
            },
            validationSchema: yup.object({
                task: yup.string().required(),
                desc: yup.string().required(),
            }),
            onSubmit: (values, { resetForm }) => {
                dispatch({type : "ADD_TODO", payload: {...values, id : NOTES.length + 1} })
                resetForm()
            }
        })

        const handleClasses = key => clsx({
            "form-control my-3": true,
            "is-invalid": formik.touched[key] && formik.errors[key],
            "is-valid": formik.touched[key] && !formik.errors[key],
        })
  return <>
  <div className="container my-3">
    <div className="row">
        <div className="col-sm-6 offset-sm-3">

            <div className="card">
                <div className="card-header alert alert-info">
                  <h1>Todo</h1>
                </div>
                <div className="card-body">
            
                  <form onSubmit={formik.handleSubmit}>
                      <div>
                          <input type="text" className={handleClasses("task")} {...formik.getFieldProps("task")} />
                          <div className='invalid-feedback'>{formik.errors.task}</div>
                      </div>
            
                       <div>
                          <input type="text" className={handleClasses("desc")} {...formik.getFieldProps("desc")} />
                          <div className='invalid-feedback'>{formik.errors.desc}</div>
                      </div>
            
                      <button type="submit" className="btn btn-info w-100 btn-lg">Add</button>
                  </form>
            
                </div>
            </div>

        </div>
    </div>

    {/* table  */}

    {
        NOTES &&<table className="table table-dark table-striped table-hover my-3">
            <thead>
              <tr>
                <th>#</th>
                <th>Task</th>
                <th>Desc</th>
                <th>actions</th>
              </tr>
            </thead>
            <tbody>
                {
                    NOTES.map(item => <tr>
                        <td>{item.id}</td>
                        <td>{item.task}</td>
                        <td>{item.desc}</td>
                        <td>
                            <button 
                                className="btn btn-danger btn-sm"
                                onClick={e => dispatch({type : "DELETE_TODO", payload: item.id})} >
                                Delete
                            </button>

                        </td>
                    </tr> )
                }
            </tbody>
    </table>
    }
  </div>
  </>
}

export default PracticeReducer