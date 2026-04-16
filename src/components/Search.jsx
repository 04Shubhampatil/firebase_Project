import { Input } from "../components/ui/input";
import { Search as SearchIcon } from "lucide-react";

export default function Search() {
return (
    <div className="w-full flex justify-center py-6 bg-[#ffffff]">
    
    <div className="relative w-full max-w-xl">
        
        {/* Icon */}
        <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />

        {/* Input */}
        <Input
        type="text"
        placeholder="Search products..."
        className="pl-14 h-11 border-gray-300 focus:border-black focus:ring-0 text-sm "
        />

    </div>

    </div>
    );
}