import React from 'react'


const Signup = () => {
  return (
    <>
    <h1>Signup Page</h1>
    <form action="">
        <label htmlFor="">Name</label>
        <input type="name" placeholder='Enter your name' name='name' required/>
        <label htmlFor="">Email</label>
        <input type="email" placeholder='Enter your Email' name='email'required/>
        <label htmlFor="Password"></label>
        <input type="password"  placeholder='Password'name='password' required/>

        <button type='sumbit'>Sumbit</button>


    </form>
    </>
  )
}

export default Signup