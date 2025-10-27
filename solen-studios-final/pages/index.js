import { useState } from 'react';
import NavBar from '../components/NavBar';
import Footer from '../components/Footer';
import Loader from '../components/Loader';

export default function Home(){
  const [loading,setLoading]=useState(true);
  return (
    <>
      {loading ? <Loader onDone={()=>setLoading(false)} /> : (
        <div>
          <NavBar />
          <section className="hero">
            <h1>Welcome to Solen Studios</h1>
            <p style={{color:'#ccc'}}>Created by <strong>Raj Khalasi</strong>. Step into the cinematic universe.</p>
            <button className="btn" style={{marginTop:16}}>Explore Universe</button>
          </section>

          <section className="cards">
            <div className="card">
              <h3 style={{color:'#b8860b'}}>Comics Universe</h3>
              <p>Read powerful stories, mythic heroes, and legendary adventures.</p>
            </div>
            <div className="card">
              <h3 style={{color:'#b8860b'}}>Cinematic Projects</h3>
              <p>Watch teasers, short films, and cinematic creations made by Solen Studios.</p>
            </div>
            <div className="card">
              <h3 style={{color:'#b8860b'}}>Join the Team</h3>
              <p>Login as an admin to manage uploads, or sign up as a user to access exclusive content.</p>
            </div>
          </section>

          <Footer />
        </div>
      )}
    </>
  )
}
