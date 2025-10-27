import NavBar from '../components/NavBar';
import Footer from '../components/Footer';

export default function Comics(){
  return (
    <div>
      <NavBar />
      <div style={{padding:30}}>
        <h1 style={{color:'#b8860b'}}>Comics</h1>
        <p>Comics gallery will appear here.</p>
      </div>
      <Footer />
    </div>
  )
}
