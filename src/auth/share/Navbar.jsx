import { Link } from "react-router-dom";
import blackLogo from "../../assets/blackLogo.png";
import { useAuth } from "@/hooks/useAuth";
import Search from "../../components/Search.jsx";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { LogOut } from "lucide-react";

const Navbar = () => {
  const { user, logout } = useAuth();

  const avatarSrc = user?.avatarUrl || "https://via.placeholder.com/40";
  const avatarFallback = user?.email?.[0]?.toUpperCase() || "U";

  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="max-w-8xl mx-15 flex items-center justify-between px-6">
        
        {/* Left: Logo */}
        <Link to="/" className="flex items-center gap-2">
          <img src={blackLogo} alt="logo" className="h-10" />
        </Link>

        {/* Right: Everything */}
        <div className="flex items-center gap-8">
          
          {/* Search */}
          <div className="w-75">
            <Search />
          </div>

          {/* Nav Links */}
          {user && (
            <div className="flex items-center gap-6 text-[16px] font-medium text-gray-700">
              <Link to="/" className="hover:text-black transition">Home</Link>
              <Link to="/add-product" className="hover:text-black transition">Add Product</Link>
              <Link to="/dashboard" className="hover:text-black transition">Dashboard</Link>
            </div>
          )}

          {/* Auth */}
          {!user ? (
            <div className="flex items-center gap-4 text-[16px] font-medium">
              <Link to="/login" className="hover:text-black transition">Login</Link>
              <Link 
                to="/signup" 
                className="bg-black text-white px-4 py-2 rounded-md hover:bg-gray-800 transition"
              >
                Signup
              </Link>
            </div>
          ) : (
            <Popover>
              <PopoverTrigger asChild>
                <Avatar className="cursor-pointer h-11 w-11">
                  <AvatarImage src={avatarSrc} className="h-12 w-12" />
                  <AvatarFallback>{avatarFallback}</AvatarFallback>
                </Avatar>
              </PopoverTrigger>

              <PopoverContent className="w-44">
                <p className="text-sm text-gray-500 mb-2">{user?.email}</p>
                <button
                  onClick={logout}
                  className="flex items-center gap-2 text-sm text-gray-700 hover:text-black transition"
                >
                  <LogOut size={16} /> Logout
                </button>
              </PopoverContent>
            </Popover>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;