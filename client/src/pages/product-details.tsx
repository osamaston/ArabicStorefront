import { Link, useRoute } from "wouter";
import { ArrowRight, ShoppingCart, Star, Truck, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { products } from "@/lib/mockData";
import { useCart } from "@/lib/cart-context";
import { useToast } from "@/hooks/use-toast";
import NotFound from "@/pages/not-found";

export default function ProductDetails() {
  const [match, params] = useRoute("/product/:id");
  const { addItem } = useCart();
  const { toast } = useToast();

  if (!match) return <NotFound />;

  const product = products.find(p => p.id === parseInt(params.id));

  if (!product) return <NotFound />;

  const handleAddToCart = () => {
    addItem(product);
    toast({
      title: "تمت الإضافة للسلة",
      description: `تم إضافة ${product.name} إلى سلة مشترياتك`,
      duration: 2000,
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      
      <main className="flex-1 container py-12">
        <Link href="/">
          <a className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-8">
            <ArrowRight className="ml-2 h-4 w-4" />
            العودة للمتجر
          </a>
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 bg-white p-8 rounded-2xl shadow-sm border">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="aspect-square bg-slate-100 rounded-xl overflow-hidden">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-8">
            <div>
              <span className="text-sm font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
                {product.category}
              </span>
              <h1 className="text-3xl font-bold mt-4 mb-2">{product.name}</h1>
              <div className="flex items-center gap-2 mb-4">
                <div className="flex text-yellow-400">
                  <Star className="h-5 w-5 fill-current" />
                  <Star className="h-5 w-5 fill-current" />
                  <Star className="h-5 w-5 fill-current" />
                  <Star className="h-5 w-5 fill-current" />
                  <Star className="h-5 w-5 fill-current" />
                </div>
                <span className="text-sm text-muted-foreground">(45 تقييم)</span>
              </div>
              <p className="text-3xl font-bold text-primary">{product.price} ر.س</p>
            </div>

            <div className="prose prose-slate max-w-none">
              <p className="text-muted-foreground leading-relaxed">
                {product.description} هذا نص تجريبي لوصف المنتج. يتميز هذا المنتج بجودة عالية وتصميم عصري يناسب جميع الأذواق. مصنوع من أجود الخامات لضمان المتانة والاستدامة.
              </p>
            </div>

            <div className="border-t border-b py-6 space-y-4">
              <div className="flex items-center gap-3 text-sm text-slate-600">
                <Truck className="h-5 w-5 text-primary" />
                <span>توصيل مجاني للطلبات فوق 500 ر.س</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-600">
                <ShieldCheck className="h-5 w-5 text-primary" />
                <span>ضمان لمدة سنتين على المنتج</span>
              </div>
            </div>

            <div className="flex gap-4">
              <Button size="lg" className="flex-1 text-lg h-12" onClick={handleAddToCart}>
                <ShoppingCart className="ml-2 h-5 w-5" />
                أضف للسلة
              </Button>
              <Button size="lg" variant="outline" className="px-8">
                شراء الآن
              </Button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
