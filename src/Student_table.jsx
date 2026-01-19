import React, { useEffect, useState } from 'react';
import './Student_table.css';

const Student_table = () => {

  const [record,setrecord]=useState([]);
  const [search,setsearch]=useState('');
  const [searchdata,setsearchdata]=useState('');

  //update
  const [editId,setEditId]=useState(null);
  const [name,setName]=useState("");
  const [std,setStd]=useState("");
  const[div,setdiv]=useState("");
  const[emark,setemark]=useState("");
  const[smark,setsmark]=useState("");
  const[dmark,setdmark]=useState("");

  useEffect(() => {
    fetch('http://localhost:5000/api/Student')
      .then(res => res.json())
      .then(data => {
        setrecord(data.data); 
      });
  }, []);

    const handleEdit = (student) => {
    setEditId(student._id);
    setName(student.name);
    setStd(student.std);
    setdiv(student.div);
    setemark(student.emark);
    setsmark(student.smark);
    setdmark(student.dmark);
  };

  const handleDelete = async (id) => {
  if (!window.confirm("Are you sure?")) return;
  const res = await fetch(`http://localhost:5000/api/Studentdelete/${id}`,     //res-Backend se aane wala response object
    {
      method: "DELETE",
    }
  );
  if (res.ok) {
    setrecord(record.filter((item) => item._id !== id));   //filter-navo array banave
  } else {
    alert("Delete failed");
  }
};

const handleUpdate = async () => {
  await fetch(`http://localhost:5000/api/Studentupdate/${editId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",   //headers-backend ma json ma deta mokalva mate
    },
    body: JSON.stringify({
      name:name,
      std:std,
      div:div,
      emark:emark,
      smark:smark,
      dmark:dmark
    }),
  });

  setrecord(
    record.map((item) =>
      item._id === editId ? { ...item,name,std,div,emark,smark,dmark } : item
    )
  );

  setEditId(null);
};

  const handlesearch=(e)=>{
      e.preventDefault();
      setsearchdata(search);
  }

  return (
    <div>
      <form className='search' onSubmit={handlesearch}>
        <label>Search...</label>
        <input type='text' value={search} onChange={(e)=>setsearch(e.target.value)}></input>
      </form>
      {editId && (
  <div style={{ marginBottom: "20px" }}>
    <input
      type="text"
      placeholder="Enter the Name"
      value={name}
      onChange={(e) => setName(e.target.value)}
    />

    <input
      type="text"
      placeholder="Enter the Standard"
      value={std}
      onChange={(e) => setStd(e.target.value)}
    />

    <input
    type="text" 
    placeholder="Enter the Division"
    value={div}
    onChange={(e)=>setdiv(e.target.value)}
    />

    <input
    type="text" 
    placeholder="Enter the English Mark"
    value={emark}
    onChange={(e)=>setemark(e.target.value)}
    />

    <input
    type="text" 
    placeholder="Enter the Science Mark"
    value={smark}
    onChange={(e)=>setsmark(e.target.value)}
    />

    <input
    type="text" 
    placeholder="Enter the Drawing Mark"
    value={dmark}
    onChange={(e)=>setdmark(e.target.value)}
    />
    <button onClick={handleUpdate}>Update</button>
  </div>
)}

      <table className="table" border={1}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Standard</th>
            <th>Division</th>
            <th>English</th>
            <th>Science</th>
            <th>Drawing</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
            {record.filter((m)=>{
              return searchdata === ""?m:
              m.std.toString().includes(searchdata);
            }).map
            ((m, index) => (

                <tr key={m._id || index}>
                <td>{m.name}</td>
                <td>{m.std}</td>
                <td>{m.div}</td>    
                <td>{m.emark}</td>
                <td>{m.smark}</td>
                <td>{m.dmark}</td>
                <td>
                  <button className='edit' onClick={()=>handleEdit(m)}>Edit</button>
                  <button className='delete' onClick={()=>handleDelete(m._id)}>Delete</button>
                </td>
            </tr>
            ))}
        </tbody>

      </table>
    </div>
  );
};

export default Student_table;