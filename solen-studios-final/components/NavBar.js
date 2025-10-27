import Link from 'next/link';
export default function NavBar(){
  return (
    <header className="header">
      <div className="brand">
        <img src="/logo.png" alt="logo"/>
        <div>
          <div style={{fontWeight:700,color:'#b8860b'}}>Solen Studios</div>
          <div style={{fontSize:12,color:'#aaa'}}>Created by Raj Khalasi</div>
        </div>
      </div>
      <nav className="nav">
        <Link href="/">Home</Link>
        <Link href="/comics">Comics</Link>
        <Link href="/videos">Videos</Link>
        <Link href="/about">About</Link>
        <Link href="/login">Login</Link>
      </nav>
    </header>
  )
}
