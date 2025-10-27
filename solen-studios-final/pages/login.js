import { useState } from 'react';
import { useRouter } from 'next/router';
import NavBar from '../components/NavBar';

export default function Login(){
  const router = useRouter();
  const [id,setId]=useState('');
  const [password,setPassword]=useState('');
  const ADMIN_ID = process.env.NEXT_PUBLIC_ADMIN_ID || 'Rajkhalasi';
  const ADMIN_PASSWORD = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || 'Raj@2710';

  function handleLogin(e){
    e.preventDefault();
    if(id === ADMIN_ID && password === ADMIN_PASSWORD){
      router.push('/admin-dashboard');
    } else {
      alert('Invalid credentials');
    }
  }

  return (
    <div>
      <NavBar />
      <div style={{padding:40,maxWidth:520,margin:'40px auto'}}>
        <h2>Login</h2>
        <form onSubmit={handleLogin}>
          <input className="input" placeholder="ID" value={id} onChange={e=>setId(e.target.value)} />
          <input className="input" type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
          <button className="btn" type="submit">Login</button>
        </form>
      </div>
    </div>
  )
}
