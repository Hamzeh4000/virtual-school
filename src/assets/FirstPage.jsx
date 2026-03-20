    import { PencilIcon } from '@heroicons/react/24/outline'
import { useState } from 'react';
const FirstPage = () => {
  const [showPassword, setShowPassword] = useState(false)
    return (  
<div class = "min-h-screen min-w-screen flex items-center justify-center bg-linear-to-r from-blue-700 to-blue-800"> 

    <div class= "bg-white shadow-2xl shadow-blue-950 border border-white/20 backdrop-blur-lg w-1/3 rounded-xl"> 
   
   
    <header>
        <div style={{
display:"flex",
flexDirection:"row",
alignItems:"center",
justifyContent:"center"
        }}>

            <h1 class="text-blue-600 text-center mt-2 text-4xl font-bold ">Elite School</h1>
             <PencilIcon className="w-7 h-7  text-blue-600 mt-2"  style={{marginLeft:"1%"}}/>



        </div>
        
         
    <div style={{width:"130px"  , height:"5px" , marginLeft:"35%" , borderRadius:"4px" , marginTop:"7px"}} class="bg-blue-600"></div>
        <h4 class="text-gray-500 text-center mt-2 text-xl font-medium">Sing in to continue</h4>
    </header> 
      <form class="flex flex-col">
         
          <div className="relative mt-8 mx-6 ">
          <label htmlFor="email" className="sr-only">
            Email
          </label>
          {/* أيقونة البريد */}
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
            <svg
              className="w-5 h-5 text-cyan-600"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <rect x="2" y="5" width="20" height="14" rx="2" />
              <path d="M22 7L12 14L2 7" />
            </svg>
          </div>
          <input
            id="email"
            type="email"
            placeholder="Email"
            required
            class="w-full pl-12 pr-4 py-3 rounded-xl border-2 border-gray-300 bg-white 
                       placeholder-gray-400 text-gray-900
                       focus:outline-none focus:ring-2 focus:ring-violet-200 
                       focus:border-cyan-600 transition"
          />
        </div>
        

         <div class="relative mt-8 mx-6">
          <label htmlFor="password" class="sr-only">
            Password
          </label>
          {/* أيقونة القفل */}
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
            <svg
              className="w-5 h-5 text-cyan-600"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <rect x="5" y="11" width="14" height="8" rx="2" />
              <path d="M8 11V8a4 4 0 118 0v3" />
            </svg>
          </div>
                 <input
            id="password"
            type= {showPassword ? "text" : "password"}
            placeholder="Password"
            required
            className="w-full pl-12 pr-12 py-3 rounded-xl border-2 border-gray-300 bg-white 
                       placeholder-gray-400 text-gray-900
                       focus:outline-none focus:ring-2 focus:ring-violet-200 
                       focus:border-cyan-600 transition"
          />
           
          {/* زر إظهار/إخفاء كلمة السر */}
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            aria-label="Toggle password visibility"
            className="absolute inset-y-0 right-3 flex items-center text-gray-500"
          >
            {showPassword ? (
              // العين المشطوبة
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M3 3l18 18" />
                <path d="M2 12s4-8 10-8 10 8 10 8-4 8-10 8S2 12 2 12z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            ) : (
              // العين المفتوحة
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M2 12s4-8 10-8 10 8 10 8-4 8-10 8S2 12 2 12z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            )}
          </button>
   </div>

   <button class=" pl-12 pr-12 py-3 rounded-xl border-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold transition mt-8 mx-6 mb-2"> Sign in </button>
   <button class=" pl-12 pr-12 py-3 rounded-xl  bg-blue-200 hover:bg-blue-400 text-blue-700 font-semibold transition  mx-6 mb-8"> Create Account </button>
   <div class="flex flex-row place-content-between mx-6 mb-2">
    <p class="text-gray-500 ">Forgot Password</p>
    <p class="text-gray-500 ">Help Center</p>
   </div>
      </form>
    </div>
</div>


    );
}
 
export default FirstPage;