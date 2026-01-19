import React, { useState } from 'react'
import './Student.css'

import axios from "axios";
import { Link } from 'react-router-dom';

const Student = () => {

    const[name,setname]=useState("");
    const[std,setstd]=useState("");
    const[div,setdiv]=useState("");
    const[emark,setemark]=useState("");
    const[smark,setsmark]=useState("");
    const[dmark,setdmark]=useState("");

     const handleSubmit = (e) => {
            e.preventDefault(); 

            axios.post("http://localhost:5000/Student",{
              name,std,div,emark,smark,dmark
            })

            .then(res=>console.log("res",res))
            .catch(err=>console.log("err",err))

            if(name && std && div && emark && smark && dmark){
              alert("Submitted Successfully.");
            }else{
              alert("All Fields are Mandatory.")
            }
            // console.log("Name:",name);
            // console.log("Standard:",std);
            // console.log("Division:",div);
            // console.log("English Mark:",emark);
            // console.log("Science Mark:",smark);
            // console.log("Drawing Mark:",dmark);
     }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <h2>Student Marksheet</h2>
  <div className='form'>
          <div className='field'>
            <label>Enter the Student Name:</label>
            <input type="text" name="name" placeholder='Enter the Student Name' onChange={(e)=>setname(e.target.value)}></input>
          </div>

          <div className='field'>
            <label>Choose The Standard:</label>
            <select id="std" name="std" onChange={(e)=>setstd(e.target.value)}>
                <option value="Select">Select Standard</option>
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
                <option value="5">5</option>
                <option value="6">6</option>
                <option value="7">7</option>
                <option value="8">8</option>
                <option value="9">9</option>
                <option value="10">10</option>
                <option value="11">11</option>
                <option value="12">12</option>
            </select>
          </div>

          <div className='field'>
            <label>Choose The Division:</label>
            <select id="div" name="div" onChange={(e)=>setdiv(e.target.value)}>
                <option value="Select">Select Division</option>
                <option value="A">A</option>
                <option value="B">B</option>
                <option value="C">C</option>
            </select>
          </div>

          <div className='field'>
            <label>Subject Marks:</label><br></br>
            <label>Enter the English Mark:</label>
            <input type="text" name="English" placeholder='Enter the English Mark' onChange={(e)=>setemark(e.target.value)}></input><br></br>
            <label>Enter the Science Mark:</label>
            <input type="text" name="Science" placeholder='Enter the Science Mark'onChange={(e)=>setsmark(e.target.value)}></input><br></br>
            <label>Enter the Drawing Mark:</label>
            <input type="text" name="Drawing" placeholder='Enter the Drawing Mark' onChange={(e)=>setdmark(e.target.value)}></input><br></br>
          </div>

            <div className='button'>
                <button className='submit'>Submit</button>
            </div>
        </div>
            <Link to="/Student_table">Student Information</Link>
      </form>
    </div>
  )
}

export default Student

