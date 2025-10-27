import NavBar from '../components/NavBar';
import Footer from '../components/Footer';

export default function About(){
  return (
    <div>
      <NavBar />
      <div style={{padding:30}}>
        <h1 style={{color:'#b8860b'}}>About Solen Studios</h1>
        <p>Created by Raj Khalasi. Contact: solenstudios25@gmail.com</p>
      </div>
      <Footer />
    </div>
  )
}
