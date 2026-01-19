import React from 'react'
import Student from './Student'
import{BrowserRouter,Routes,Route} from 'react-router-dom';
import Student_table from './Student_table';

const App = () => {
  return (
    <BrowserRouter>
    <Routes>
        <Route path="/Student" element={<Student/>}/>
        <Route path="/Student_table" element={<Student_table/>}/>
    </Routes>
    </BrowserRouter>

  )
}

export default App


