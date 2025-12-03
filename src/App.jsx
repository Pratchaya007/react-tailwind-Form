import { useEffect, useState } from "react"
import SignlnSignUp from "./components/SignlnSignUp"
import { FaRegSun } from "react-icons/fa";
import { LuMoonStar } from "react-icons/lu";


const App = () => {

  const [mode,setMode] = useState(() => {
    const saveMode = localStorage.getItem('Mode')
    return saveMode ? JSON.parse(saveMode): false ; 
  })

  useEffect(()=>{
    mode ? document.documentElement.classList.add('dark') : document.documentElement.classList.remove('dark');
    localStorage.setItem('Mode',JSON.stringify(mode));
  },[mode])

  const toggleMode = () => {
    setMode(!mode)
  }

  return (
    <div className="bg-linear-135 from-blue-950 via-blue-900 to-blue-800 dark:bg-white">
      <div className="bg-neutral-200 mt-2 shadow-2xl px-2 py-2 rounded-full fixed right-4 animate-pulse" onClick={toggleMode}>
        {mode ? <LuMoonStar className="text-amber-500"/>:<FaRegSun className="text-amber-600"/>}
      </div>
      <SignlnSignUp mode={mode} toggleMode={toggleMode}/>
    </div>
  )
}
export default App