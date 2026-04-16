import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../envaroment/envaroment.js";
import { Link, useNavigate } from "react-router-dom";
import { Mail, ArrowRight, Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";

import { Button } from "../components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";

const Login = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await signInWithEmailAndPassword(auth, form.email, form.password);
      toast.success("Login successful");
      navigate("/");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
   <div className="min-h-screen bg-[#f5f5f5] flex items-center justify-center p-4">

  <Card className="w-full max-w-md border border-gray-200 shadow-sm">

    <CardHeader className="px-8 pt-8 pb-4">
      <CardTitle className="text-2xl font-semibold">Login</CardTitle>
      <CardDescription className="text-sm text-gray-500">
        Don’t have an account?{" "}
        <Link to="/signup" className="underline hover:text-black">
          Sign Up
        </Link>
      </CardDescription>
    </CardHeader>

    <form onSubmit={handleSubmit}>
      <CardContent className="space-y-5 px-8">

        {/* Email */}
        <div className="space-y-2">
          <Label>Email</Label>
          <div className="relative">
            <Input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className="h-11 pr-10 border-gray-300 focus:border-black focus:ring-0"
              required
            />
            <Mail className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          </div>
        </div>

        {/* Password */}
        <div className="space-y-2">
          <Label>Password</Label>
          <div className="relative">
            <Input
              name="password"
              type={showPassword ? "text" : "password"}
              value={form.password}
              onChange={handleChange}
              className="h-11 pr-10 border-gray-300 focus:border-black focus:ring-0"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-black"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

      </CardContent>

      <CardFooter className="px-8 pb-8 pt-4">
        <Button
          type="submit"
          disabled={isLoading}
          className="w-full h-11 bg-black text-white hover:bg-gray-900"
        >
          {isLoading ? "Logging in..." : "Login"}
        </Button>
      </CardFooter>
    </form>

  </Card>
</div>
  );
};

export default Login;