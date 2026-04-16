import { collection, getDocs } from "firebase/firestore";
import { db } from "../envaroment/envaroment.js";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import {
  Card,
  CardDescription,
  CardHeader,
  CardFooter,
} from "@/components/ui/card";
import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth.js";
import Loading from "@/components/Loading.jsx";
import { useNavigate } from "react-router-dom";

export default function ProductDashboard() {
  const [products, setProducts] = useState([]);

  const { user, loading } = useAuth();
  const navigate = useNavigate();

  const getData = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "products"));

      const productList = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setProducts(productList);
    } catch (error) {
      console.error(error);
      toast.error(error.message);
    }
  };

  useEffect(() => {
    if (!loading) {
      if (!user) {
        navigate("/login"); // 🚨 redirect if not logged in
      } else {
        getData(); // ✅ only fetch if authenticated
      }
    }
  }, [user, loading]);

  // show loader while checking auth
  if (loading) return <Loading />;

  return (
    <div className="min-h-screen bg-[#f5f5f5] p-6">
      <div className="max-w-full mx-auto grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((product) => (
          <Card
            key={product.id}
            className="group border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300"
          >
            <div className="h-55 w-full overflow-hidden bg-gray-100">
              <img
                src={product.image}
                alt={product.title}
                className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>

            <div className="p-4 flex flex-col gap-2">
              <h2 className="text-lg font-semibold text-gray-900 line-clamp-1">
                {product.title}
              </h2>

              <p className="text-sm text-gray-500 line-clamp-2">
                {product.description}
              </p>

              <div className="flex items-center justify-between mt-3">
                <span className="text-base font-bold text-black">
                  ₹{product.price}
                </span>

                <Button
                  size="sm"
                  className="bg-black text-white hover:bg-gray-900"
                >
                  View
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
