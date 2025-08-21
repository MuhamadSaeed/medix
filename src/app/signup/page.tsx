import Image from "next/image";
import Link from "next/link";

export default function Signup() {
  return (
    <div className="h-screen flex">
      <div className="w-full md:w-1/2 flex flex-col bg-white h-screen relative">
        
        <div className="absolute left-6 top-4 sm:left-12 sm:top-6"> 
          <div className="w-[100px] h-[25px] sm:w-[120px] sm:h-[30px]">
            <Image src="/assets/images/logo.png" alt="signup logo" fill className="object-contain" />
          </div>
        </div>

        <div className="flex flex-col items-center px-6 sm:px-12 mt-20">
          <div className="w-full max-w-sm">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-3">Sign Up</h2>

            <form className="space-y-2.5">
              <div>
                {/* <label htmlFor="firstName" className="block text-xs font-medium text-gray-700 mb-1"> first name </label> */}
                <input id="firstName" name="firstName" type="text" required placeholder="fisrt name"
                  className="w-full px-3 py-3 border border-gray-300 rounded-md focus:ring-1 focus:ring-[#2D9CDB] focus:border-[#2D9CDB] outline-none text-sm" />
              </div>

              <div>
                {/* <label htmlFor="lastName" className="block text-xs font-medium text-gray-700 mb-1"> last name</label> */}
                <input id="lastName" name="lastName" type="text" required placeholder="last name"
                  className="w-full px-3 py-3 border border-gray-300 rounded-md focus:ring-1 focus:ring-[#2D9CDB] focus:border-[#2D9CDB] outline-none text-sm" />
              </div>

              <div>
                {/* <label htmlFor="email" className="block text-xs font-medium text-gray-700 mb-1" > email </label> */}
                <input id="email" name="email" type="email" required placeholder="email"
                  className="w-full px-3 py-3 border border-gray-300 rounded-md focus:ring-1 focus:ring-[#2D9CDB] focus:border-[#2D9CDB] outline-none text-sm" />
              </div>

              <div>
                {/* <label htmlFor="password" className="block text-xs font-medium text-gray-700 mb-1" > password </label> */}
                <input id="password" name="password" type="password" required placeholder="password"
                  className="w-full px-3 py-3 border border-gray-300 rounded-md focus:ring-1 focus:ring-[#2D9CDB] focus:border-[#2D9CDB] outline-none text-sm" />
              </div>

              <div>
                {/* <label htmlFor="confirmPassword" className="block text-xs font-medium text-gray-700 mb-1" > confirm password </label> */}
                <input id="confirmPassword" name="confirmPassword" type="password" required placeholder="confirm password"
                  className="w-full px-3 py-3 border border-gray-300 rounded-md focus:ring-1 focus:ring-[#2D9CDB] focus:border-[#2D9CDB] outline-none text-sm" />
              </div>

              <div className="pt-1">
                <button type="submit" className="w-full bg-[#2D9CDB] text-white py-3 px-3 rounded-md cursor-pointer hover:bg-[#0078bd] transition duration-300" > create account </button>
              </div>
            </form>

            <div className="text-center mt-2">
              <p className="text-xs text-gray-900"> have an account?{" "}
                <Link href="/login" className="text-[#2D9CDB]" > Log in </Link>
              </p>
            </div>

            <div className="relative my-4">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="px-2 bg-white text-gray-600"> or continue with </span>
              </div>
            </div>

            <div className="space-y-2.5">
              <button type="button" className="w-full flex items-center justify-center px-3 py-3 border border-[#2D9CDB] cursor-pointer rounded-md bg-white text-sm text-gray-900 hover:bg-gray-50 transition duration-300" >
                <Image src="/assets/icons/email_icon.png" alt="Email" width={16} height={16} className="mr-1 mb-0.5" /> Sign Up with Email
              </button>

              <button type="button" className="w-full flex items-center justify-center px-3 py-3 border border-[#2D9CDB] cursor-pointer rounded-md bg-white text-sm text-gray-900 hover:bg-gray-50 transition duration-300" >
                <Image src="/assets/icons/google_icon.png" alt="Google" width={16} height={16} className="mr-1 mb-0.5" /> Sign Up with Google
              </button>

              <button type="button" className="w-full flex items-center justify-center px-3 py-3 border border-[#2D9CDB] cursor-pointer rounded-md bg-white text-sm text-gray-900 hover:bg-gray-50 transition duration-300" >
                <Image src="/assets/icons/facebook_icon.png" alt="Facebook" width={16} height={16} className="mr-1 mb-0.5" /> Sign Up with Facebook
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="hidden md:block md:w-1/2 relative h-screen">
        <Image src="/assets/images/signup_side.png" alt="Signup side" fill className="object-cover"/>
      </div>
    </div>
  );
}
