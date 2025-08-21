import Image from "next/image";
import Link from "next/link";

export default function Login() {
  return (
    <div className="h-screen w-full bg-[#2D9CDB] relative flex">
      
      <div className="absolute left-6 top-4 sm:left-12 sm:top-6">
        <div className="w-[100px] h-[25px] sm:w-[120px] sm:h-[30px]">
          <Image src="/assets/images/login_logo.png" alt="login logo" fill className="object-contain" />
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center">
        <div className="bg-white w-[90%] sm:w-[80%] md:w-[70%] h-auto md:h-[85%] rounded-2xl shadow-lg px-6 py-8 sm:px-8 sm:py-10">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-3">Log In</h2>
          
          <form className="space-y-4 sm:space-y-6 flex flex-col justify-center items-center">
            <div className="w-[100%] sm:w-[60%] lg:w-[40%]">
              <input id="email" name="email" type="email" required placeholder="email"
                className="w-full px-3 py-2 sm:py-3 border border-gray-400 rounded-md focus:ring-1 focus:ring-[#2D9CDB] focus:border-[#2D9CDB] outline-none text-sm" />
            </div>
            <div className="w-[100%] sm:w-[60%] lg:w-[40%]">
              <input id="password" name="password" type="password" required placeholder="password"
                className="w-full px-3 py-2 sm:py-3 border border-gray-400 rounded-md focus:ring-1 focus:ring-[#2D9CDB] focus:border-[#2D9CDB] outline-none text-sm" />
            </div>
            <button type="submit" className="w-[100%] sm:w-[60%] lg:w-[40%] bg-[#2D9CDB] text-white py-2 sm:py-3 rounded-md font-medium cursor-pointer hover:bg-[#0076ba] transition duration-300">login</button>
          </form>

          <div className="text-center mt-3 sm:mt-4">
            <Link href="/forgot-password" className="text-xs sm:text-sm text-[#2D9CDB] hover:underline">forget password?</Link>
          </div>

          <div className="relative w-[100%] sm:w-[60%] lg:w-[40%] m-auto my-4 sm:my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-[10px] sm:text-xs">
              <span className="px-2 bg-white text-gray-500">or continue with</span>
            </div>
          </div>
          <div className="space-y-2.5">
            <button type="button" 
              className="w-[100%] sm:w-[60%] lg:w-[40%] mx-auto flex items-center justify-center px-3 py-2 sm:py-3 border border-[#2D9CDB] cursor-pointer rounded-md bg-white text-xs sm:text-sm text-gray-900 hover:bg-gray-50 transition duration-300" >
              <Image src="/assets/icons/email_icon.png" alt="Email" width={16} height={16} className="mr-1 mb-0.5" /> Sign In with Email
            </button>
            <button type="button" 
              className="w-[100%] sm:w-[60%] lg:w-[40%] mx-auto flex items-center justify-center px-3 py-2 sm:py-3 border border-[#2D9CDB] cursor-pointer rounded-md bg-white text-xs sm:text-sm text-gray-900 hover:bg-gray-50 transition duration-300" >
              <Image src="/assets/icons/google_icon.png" alt="Google" width={16} height={16} className="mr-1 mb-0.5" /> Sign In with Google
            </button>
            <button type="button" 
              className="w-[100%] sm:w-[60%] lg:w-[40%] mx-auto flex items-center justify-center px-3 py-2 sm:py-3 border border-[#2D9CDB] cursor-pointer rounded-md bg-white text-xs sm:text-sm text-gray-900 hover:bg-gray-50 transition duration-300" >
              <Image src="/assets/icons/facebook_icon.png" alt="Facebook" width={16} height={16} className="mr-1 mb-0.5" /> Sign In with Facebook
            </button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 right-0 w-[150px] h-[150px] md:w-[250px] md:h-[250px] lg:w-[350px] lg:h-[350px] hidden sm:block">
        <Image src="/assets/images/login_side.png" alt="rigth bottom imagr" fill className="object-contain z-20" />
      </div>
    </div>
  );
}
