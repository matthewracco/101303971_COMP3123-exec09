import logo from './logo.svg';
import './App.css';
import React, { useState } from 'react';

function App() {

const [student] = useState({
    course: "Fullstack Development - I",
    lab: "React JS Programming Week09 Lab exercise",
    id: "101303971",
    name: "Matthew Racco",
    college: "George Brown College, Toronto"
  });

  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <h1>Welcome to {student.course}</h1>
        <h2>{student.lab}</h2>
        <p>{student.id}</p>
        <p>{student.name}</p>
        <p>{student.college}</p>  
      </header>
    </div>
  );
}

export default App;
