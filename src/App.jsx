import { useState } from 'react'
import Form from "./Form";
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [showForm, setShowForm] = useState(false)
   const handleSubmit = (value) => {
    setTimeout(() => {
      alert("Submitted value: " + value);
    }, 1000);

    setShowForm(false);
  };

  return (
    <>
      <button onClick={() => setShowForm(!showForm)}>
        {showForm ? "Hide" : "Show"} Form
      </button>

      {showForm ? <Form onSubmit={handleSubmit} /> : null}
    </>
  )
}

export default App
