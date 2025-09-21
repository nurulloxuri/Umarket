import { useState } from "react"
import { User } from "lucide-react"

export default function UserProfileDropdown({ user, onLogout }) {
   const [isOpen, setIsOpen] = useState(false)

   return (
      <div className="relative">
         <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center space-x-2 text-white hover:bg-white/20 px-3 py-2 rounded-lg transition-all duration-300 hover:scale-105"
         >
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-400 to-blue-400 flex items-center justify-center">
               <User className="w-4 h-4 text-white" />
            </div>
            <span className="hidden md:block font-medium">{user.name}</span>
         </button>

         {isOpen && (
            <div
               className="fixed md:absolute left-0 md:left-auto right-0 md:right-0 top-35 md:top-full bg-white rounded-t-xl md:rounded-xl shadow-xl border py-2 w-full md:min-w-[220px] md:max-w-[90vw] z-50 animate-slide-up"
            >
               <div className="px-4 py-3 border-b">
                  <p className="font-medium text-gray-900">{user.name}</p>
                  <p className="text-sm text-gray-500">{user.email}</p>
               </div>

               <button
                  onClick={() => {
                     setIsOpen(false)
                     onLogout()
                  }}
                  className="w-full text-left px-4 py-3 flex items-center space-x-2 transition-colors"
               >
                  <div className="logout-banner banner-appear w-full justify-start">
                     <span className="arrow-left" aria-hidden="true" />
                     <span>←</span>
                     <span className="ml-2">Выйти из аккаунта</span>
                  </div>
               </button>
            </div>
         )}
      </div>
   )
}
