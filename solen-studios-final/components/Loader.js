import { motion } from 'framer-motion';
export default function Loader({onDone}){
  setTimeout(()=>{ if(onDone) onDone() }, 3500);
  return (
    <div className="logo-loader">
      <motion.img src="/logo.png" alt="logo" initial={{scale:0,opacity:0}} animate={{scale:1,opacity:1}} transition={{duration:1.8}} style={{width:180,height:180}} />
      <motion.h2 initial={{opacity:0}} animate={{opacity:1}} transition={{delay:1.2}}>Solen Studios</motion.h2>
    </div>
  )
}
