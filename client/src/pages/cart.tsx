import { Link } from "wouter";
import { Trash2, ArrowRight, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useCart } from "@/lib/cart-context";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export default function Cart() {
  const { items, removeItem, updateQuantity, total, clearCart } = useCart();
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { toast } = useToast();

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    setIsCheckingOut(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsCheckingOut(false);
      setIsSuccess(true);
      clearCart();
      toast({
        title: "تم الطلب بنجاح!",
        description: "شكراً لطلبك. سيتم التواصل معك قريباً.",
        duration: 5000,
      });
    }, 2000);
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen flex flex-col bg-slate-50">
        <Navbar />
        <main className="flex-1 container py-24 flex flex-col items-center justify-center text-center">
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-6 text-green-600">
            <CheckCircle className="h-12 w-12" />
          </div>
          <h1 className="text-3xl font-bold mb-4">تم استلام طلبك بنجاح!</h1>
          <p className="text-muted-foreground max-w-md mb-8">
            شكراً لتسوقك معنا. رقم الطلب #12345.
            سنقوم بإرسال تفاصيل الطلب إلى بريدك الإلكتروني.
          </p>
          <Link href="/">
            <Button size="lg">العودة للرئيسية</Button>
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      
      <main className="flex-1 container py-12">
        <h1 className="text-3xl font-bold mb-8">سلة المشتريات</h1>

        {items.length === 0 ? (
          <div className="text-center py-24 bg-white rounded-2xl border shadow-sm">
            <h2 className="text-xl font-semibold mb-4">السلة فارغة</h2>
            <p className="text-muted-foreground mb-8">لم تقم بإضافة أي منتجات للسلة بعد.</p>
            <Link href="/">
              <Button>تصفح المنتجات</Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => (
                <div key={item.id} className="flex gap-4 bg-white p-4 rounded-xl border shadow-sm">
                  <div className="h-24 w-24 bg-slate-100 rounded-lg overflow-hidden flex-shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-semibold">{item.name}</h3>
                        <p className="text-sm text-muted-foreground">{item.category}</p>
                      </div>
                      <p className="font-bold text-primary">{item.price} ر.س</p>
                    </div>
                    <div className="flex justify-between items-center mt-4">
                      <div className="flex items-center gap-2">
                        <Button 
                          variant="outline" 
                          size="icon" 
                          className="h-8 w-8"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                        >
                          -
                        </Button>
                        <span className="w-8 text-center text-sm">{item.quantity}</span>
                        <Button 
                          variant="outline" 
                          size="icon" 
                          className="h-8 w-8"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                          +
                        </Button>
                      </div>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="text-destructive hover:text-destructive hover:bg-destructive/10"
                        onClick={() => removeItem(item.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary & Checkout */}
            <div className="lg:col-span-1">
              <div className="bg-white p-6 rounded-xl border shadow-sm sticky top-24">
                <h3 className="font-bold text-lg mb-4">ملخص الطلب</h3>
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">المجموع الفرعي</span>
                    <span>{total} ر.س</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">الضريبة (15%)</span>
                    <span>{Math.round(total * 0.15)} ر.س</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">الشحن</span>
                    <span className="text-green-600">مجاني</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between font-bold text-lg">
                    <span>الإجمالي</span>
                    <span>{Math.round(total * 1.15)} ر.س</span>
                  </div>
                </div>

                <form onSubmit={handleCheckout} className="space-y-4">
                  <h4 className="font-medium text-sm">معلومات الشحن (تجريبي)</h4>
                  <Input placeholder="الاسم الكامل" required />
                  <Input placeholder="رقم الجوال" required />
                  <Input placeholder="العنوان" required />
                  
                  <Button type="submit" className="w-full h-12 text-lg mt-4" disabled={isCheckingOut}>
                    {isCheckingOut ? "جاري المعالجة..." : "إتمام الطلب"}
                  </Button>
                </form>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
