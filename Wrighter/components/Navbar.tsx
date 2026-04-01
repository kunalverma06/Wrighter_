const Navbar = ()=>{
    return(
        <div>
            {/* Navigation */}
                  <nav className="relative z-10 flex justify-between items-center px-8 py-6 backdrop-blur-sm bg-white/5 border-b border-white/10">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg flex items-center justify-center font-bold text-xl">
                W
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                WebApp
              </span>
            </div>
            
            <div className="flex gap-4">
              <button className="px-6 py-2.5 rounded-lg border border-white/20 backdrop-blur-sm bg-white/5 hover:bg-white/10 transition-all duration-300 font-medium">
                Login
              </button>
              <button className="px-6 py-2.5 rounded-lg bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 transition-all duration-300 font-medium shadow-lg hover:shadow-purple-500/50">
                Sign Up
              </button>
            </div>
                  </nav>
        </div>
    )
}
export default Navbar;