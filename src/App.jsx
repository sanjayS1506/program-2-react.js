// 
import React, { useState } from 'react'

function App() {
  const [name, setname] = useState("");
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");
  const [submitData, setsubmitData] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
    const data = { name, email, password };
    setsubmitData(data)
    setname("")
    setemail("")
    setpassword("")
  }
  return (
    <div>
      <h1>Forms</h1>
      <form onSubmit={handleSubmit}>

        <label >Name:</label>
        <input type="text"
          value={name}
          placeholder='Enter name'
          onChange={(e) => setname(e.target.value)}
          required />

        <br />

        <label >Email:</label>
        <input type="email"
          value={email}
          placeholder='Enter Email'
          onChange={(e) => setemail(e.target.value)}
          required />
        <br />

        <label >Password:</label>
        <input type="password"
          value={password}
          placeholder='Enter Passsword'
          onChange={(e) => setpassword(e.target.value)}
          required />
        <br />

        <button type='submit'>Submit</button>

       
      </form>
       {submitData && (
          <div>
            <p><strong>Name : </strong>{submitData.name}</p>
            <p><strong>Email : </strong>{submitData.email}</p>
            <p><strong>Password : </strong>{submitData.password}</p>
          </div>
        )}
    </div>
    
  )
}

export default App
