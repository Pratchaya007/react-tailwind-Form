import { useState } from "react";
import { FaGoogle } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { IoLogoYoutube } from "react-icons/io";



const SignlnSignUp = ({mode,toggleMode}) => {

  const [show,setShow] = useState(false)
  const [data,setData] = useState({
    email: '',
    password: '',
  });

  // fn การทำงานเก็บข้อมูล
  const handleChange = (e) => {
    const {name,value} = e.target;
    setData((prev) =>({
      ...prev,//เปิดกล่อวก่อนแล้วเพิ่มลงไป
      [name]: value,
    }));
  }

  const handlesubmit = (e) => {
    const oldData = JSON.parse(localStorage.getItem('Person')) || [] ; //โหลดข้อมูลเก่ามาก่อน

    oldData.push(data);// เพิ่มลงใน data 

    localStorage.setItem('Person',JSON.stringify(oldData))
    alert('ระบบได้ทำการบันทึกข้อมูลเรียบร้อย✅')
  }
  const isDisabled = data.email.trim() === '' || data.password.trim() === '' ;


  return (
    <div className="min-h-screen flex items-center justify-center p-8 dark:bg-white">
      <div className="container max-w-md w-full p-8 bg-blue-950/30 rounded-2xl shadow-xl backdrop-blur-xl border border-blue-800/50 relative">
        <div className="absolute inset-0 bg-linear-to-br from-blue-800/20 to-transparent rounded-2xl"></div>
        <div className="relative">
          <h2 className="text-2xl font-semibold text-yellow-300 mb-2 text-center">
            {show ? 'Create an Account':'Welcome Back'}
          </h2>
          <p className="text-white text-center">{show ? 'sing in to continue your journey':'Join our community today'}</p>
          <form className="mt-8 space-y-5">
            {show && 
              <div className="group">
              <input
                type="text"
                placeholder="Full Name"
                className="w-full p-4 border bg-blue-900/30 rounded-xl border-blue-700/50 text-white placeholder-blue-300/50 outline-none focus:ring-2 focus:ring-yellow-400/50 focus:border-transparent transition-all"
              />
            </div>
            }
            <div className="group">
              <input
                name="email"
                type="email"
                placeholder="Email Address"
                className="w-full p-4 border bg-blue-900/30 rounded-xl border-blue-700/50 text-white placeholder-blue-300/50 outline-none focus:ring-2 focus:ring-yellow-400/50 focus:border-transparent transition-all"
                onChange={handleChange}
                value={data.email}
              />
            </div>
              <div className="group">
              <input
                name="password"
                type="password"
                placeholder="Password"
                className="w-full p-4 border bg-blue-900/30 rounded-xl border-blue-700/50 text-white placeholder-blue-300/50 outline-none focus:ring-2 focus:ring-yellow-400/50 focus:border-transparent transition-all"
                onChange={handleChange}
                value={data.password}
              />
            </div>
            <button type="submit"  disabled={isDisabled} className="group bg-amber-500 w-full p-3 rounded-xl text-black text-sm font-semibold hover:bg-amber-400 hover:text-white focus:scale-105" onClick={handlesubmit} >
              {show ? 'Create Account':'Sign In'}
            </button>
            <p className="text-center text-neutral-300 text-sm">
              Already have an account?
              <span className="ml-1 border-b text-yellow-500 font-bold" onClick={() => setShow(!show)} >
                {show ? 'Sing In' : 'Sing Up'}
              </span>
            </p>
            <div className="mt-8 pt-6 border-t border-blue-800/30">
              <p className="text-center text-neutral-400 text-xs ">Or contine with</p>
              <div className="flex justify-center space-x-6 mt-5">
                <div>
                  <button className="p-3 bg-blue-900/40 rounded-lg hover:bg-blue-800/50 transition-colors text-yellow-400 hover:text-yellow-300">
                    <FaGoogle />
                  </button>
                </div>
                <div>
                  <button className="p-3 bg-blue-900/40 rounded-lg hover:bg-blue-800/50 transition-colors text-yellow-400 hover:text-yellow-300">
                    <FaFacebook />
                  </button>
                </div>
                <div>
                  <button className="p-3 bg-blue-900/40 rounded-lg hover:bg-blue-800/50 transition-colors text-yellow-400 hover:text-yellow-300">
                    <IoLogoYoutube />
                  </button>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
export default SignlnSignUp;
/*
className="space-y-5">เพิ่มช่องว่างระหว่างลูกแต่ละตัวต้องการให้ฟอร์มแต่ละ input ห่างกัน
  <div>A</div>   ← ไม่มีช่องว่างก่อนตัวแรก
  <div>B</div>   ← มี mt-5
  <div>C</div>   ← มี mt-5
  focus:ring-2 ขนาดของเส้นขอบในการโฟกัส ทำ เส้นเรืองแสง (ring)❗️
*/
