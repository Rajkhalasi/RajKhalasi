import { useState } from 'react';
import NavBar from '../components/NavBar';
import Footer from '../components/Footer';

export default function AdminDashboard(){
  const [comicFile,setComicFile]=useState(null);
  const [status,setStatus]=useState('');

  async function uploadComic(e){
    e.preventDefault();
    if(!comicFile) return alert('Choose a file');
    const form = new FormData();
    form.append('file', comicFile);
    form.append('title', comicFile.name);
    const res = await fetch('/api/upload', {
      method:'POST',
      headers:{ 'x-admin-secret': process.env.NEXT_PUBLIC_ADMIN_UPLOAD_SECRET || '' },
      body: form
    });
    const data = await res.json();
    if(res.ok) setStatus('Uploaded: '+data.url);
    else setStatus('Error: '+(data.error||'unknown'));
  }

  return (
    <div>
      <NavBar />
      <div style={{padding:30}}>
        <h1 style={{color:'#b8860b'}}>Admin Dashboard</h1>
        <section style={{marginTop:20}}>
          <h3>Upload Comic</h3>
          <input type="file" onChange={e=>setComicFile(e.target.files[0])} />
          <button className="btn" onClick={uploadComic} style={{marginLeft:8}}>Upload</button>
        </section>

        <div style={{marginTop:20,color:'#ccc'}}>{status}</div>
      </div>
      <Footer />
    </div>
  )
}
