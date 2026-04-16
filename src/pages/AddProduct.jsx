import { useState } from "react";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../envaroment/envaroment.js";
import { Link, useNavigate } from "react-router-dom";
import { Package, FileText, DollarSign, Image } from "lucide-react";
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

const ProductForm = {
  title: "",
  description: "",
  price: "",
  image: "",
};

const AddProduct = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState(ProductForm);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

   try {
    // Using addDoc + collection instead of setDoc + doc
    await addDoc(collection(db, "products"), {
      title: formData.title,
      description: formData.description,
      price: Number(formData.price),
      image: formData.image,
      createdAt: serverTimestamp(),
    });

    toast.success("Product added successfully");
    navigate("/dashboard");
  } catch (error) {
    toast.error("Error: " + error.message);
  } finally {
    setIsLoading(false);
  }

  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <Card className="w-full max-w-lg border border-gray-200 shadow-md rounded-lg">
        {/* Header */}
        <CardHeader className="px-8 pt-8 pb-4">
          <CardTitle className="text-3xl font-bold text-gray-800">
            Add Product
          </CardTitle>
          <CardDescription className="text-sm text-gray-500 mt-1">
            Fill in the details to list your product for sale.
            <Link to="/" className="underline ml-2 hover:text-black">
              Back to Home
            </Link>
          </CardDescription>
        </CardHeader>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-6 px-8">
            {/* Product Name */}
            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700">
                Product Name
              </Label>
              <div className="relative">
                <Input
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Enter product name"
                  className="h-12 pr-10 border-gray-300 focus:border-black focus:ring-0 text-sm"
                  required
                />
                <Package className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              </div>
            </div>

            {/* Product Description */}
            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700">
                Product Description
              </Label>
              <div className="relative">
                <Input
                  name="description"
                  type="text"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Enter product description"
                  className="h-12 pr-10 border-gray-300 focus:border-black focus:ring-0 text-sm"
                  required
                />
                <FileText className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              </div>
            </div>

            {/* Product Price */}
            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700">
                Product Price
              </Label>
              <div className="relative">
                <Input
                  name="price"
                  type="number"
                  value={formData.price}
                  onChange={handleChange}
                  placeholder="Enter product price"
                  className="h-12 pr-10 border-gray-300 focus:border-black focus:ring-0 text-sm"
                  required
                />
                <DollarSign className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              </div>
            </div>

            {/* Product Image */}
            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700">
                Product Image
              </Label>
              <div className="relative">
                <Input
                  name="image"
                  type="text"
                  value={formData.image}
                  onChange={handleChange}
                  placeholder="Enter product image URL"
                  className="h-12 pr-10 border-gray-300 focus:border-black focus:ring-0 text-sm"
                  required
                />
                <Image className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              </div>
            </div>
          </CardContent>

          {/* Footer */}
          <CardFooter className="px-8 pb-8 pt-4">
            <Button
              type="submit"
              disabled={isLoading}
              className="w-full h-12 bg-black text-white text-sm font-medium rounded-md hover:bg-gray-900 transition"
            >
              {isLoading ? "Adding..." : "Add Product"}
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
};

export default AddProduct;
