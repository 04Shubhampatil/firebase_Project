import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";

import { auth} from "../envaroment/envaroment.js";
import { Link, useNavigate } from "react-router-dom";
import { Mail, User, ArrowRight, Eye, EyeOff } from "lucide-react";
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

const INITIAL_FORM = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
};

const Signup = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState(INITIAL_FORM);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    if (formData.password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }

    setIsLoading(true);

    try {
      const res = await createUserWithEmailAndPassword(
        auth,
        formData.email,
        formData.password
      );

      console.log(res);
      
      toast.success("Account created successfully");
      navigate("/login");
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
      <CardTitle className="text-2xl font-semibold">
        Create Account
      </CardTitle>
      <CardDescription className="text-sm text-gray-500">
        Already have an account?{" "}
        <Link to="/login" className="underline hover:text-black">
          Login
        </Link>
      </CardDescription>
    </CardHeader>

    <form onSubmit={handleSubmit}>
      <CardContent className="space-y-5 px-8">

        {/* Name */}
        <div className="space-y-2">
          <Label>Full Name</Label>
          <div className="relative">
            <Input
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
              className="h-11 pr-10 border-gray-300 focus:border-black focus:ring-0"
              required
            />
            <User className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          </div>
        </div>

        {/* Email */}
        <div className="space-y-2">
          <Label>Email</Label>
          <div className="relative">
            <Input
              name="email"
              type="email"
              value={formData.email}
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
              value={formData.password}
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

        {/* Confirm Password */}
        <div className="space-y-2">
          <Label>Confirm Password</Label>
          <div className="relative">
            <Input
              name="confirmPassword"
              type={showConfirmPassword ? "text" : "password"}
              value={formData.confirmPassword}
              onChange={handleChange}
              className="h-11 pr-10 border-gray-300 focus:border-black focus:ring-0"
              required
            />
            <button
              type="button"
              onClick={() =>
                setShowConfirmPassword(!showConfirmPassword)
              }
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-black"
            >
              {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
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
          {isLoading ? "Creating..." : "Create Account"}
        </Button>
      </CardFooter>
    </form>

  </Card>
</div>
  );
};

export default Signup;