
import React, { useState } from 'react'

export default function Login() {
    const [email,setEmail] = useState('');
    const [password,setPassword] = useState('');
    const [rememberMe, setRememberMe] = useState(false);


    const handleLogin = (e)=>{
        e.preventDefault();
        console.log('Login details:', {email, password}, rememberMe);
    }
  return (
    <>
        <h1>Login</h1>
        <form>
            <div>
                <label htmlFor="email">Email:</label>
                <input type="text" id="email" name="email" required
                 value={email} 
                onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div>
                <label htmlFor="password">Password:</label>
                <input type="password" id="password" name="password" required
                 value={password}
                onChange={(e) => setPassword(e.target.value)} />
            </div>
            <div>
                <input type="checkbox" id="rememberMe" name="rememberMe"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)} />
                <label htmlFor="rememberMe">Remember Me</label>
            </div>
            <button 
            onClick={handleLogin}
            type="submit">Login</button>
        </form>
    </>
  )
}
