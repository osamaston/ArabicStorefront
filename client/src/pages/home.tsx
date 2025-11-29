import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ProductCard } from "@/components/ui/product-card";
import { Button } from "@/components/ui/button";
import { products, categories } from "@/lib/mockData";
import heroImage from '@assets/generated_images/e-commerce_hero_banner_with_arabic_aesthetic.png';
import { ArrowLeft } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative bg-slate-50 overflow-hidden">
          <div className="container flex flex-col-reverse md:flex-row items-center py-12 md:py-24 gap-8">
            <div className="flex-1 space-y-6 text-right z-10">
              <h1 className="text-4xl md:text-6xl font-bold text-slate-900 leading-tight">
                تسوق أرقى المنتجات <br />
                <span className="text-primary">بلمسة عربية أصيلة</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-xl mr-0">
                اكتشف تشكيلة واسعة من المنتجات العصرية التي تناسب ذوقك الرفيع. جودة عالية وأسعار منافسة.
              </p>
              <Button size="lg" className="gap-2 px-8 text-lg h-12">
                تسوق الآن <ArrowLeft className="h-5 w-5" />
              </Button>
            </div>
            <div className="flex-1 relative w-full max-w-lg md:max-w-none">
              <div className="relative aspect-[4/3] md:aspect-[16/9] rounded-2xl overflow-hidden shadow-2xl transform md:-rotate-2 hover:rotate-0 transition-transform duration-500">
                <img 
                  src={heroImage} 
                  alt="Hero Banner" 
                  className="object-cover w-full h-full"
                />
              </div>
              {/* Decorative Elements */}
              <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-secondary rounded-full -z-10 opacity-50 blur-xl"></div>
              <div className="absolute -top-6 -left-6 w-32 h-32 bg-primary rounded-full -z-10 opacity-20 blur-xl"></div>
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section id="categories" className="py-16 container">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold">تصفح الأقسام</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.map((category) => (
              <div key={category.id} className="group cursor-pointer">
                <div className="h-32 bg-slate-100 rounded-xl flex items-center justify-center border-2 border-transparent group-hover:border-primary/20 group-hover:bg-primary/5 transition-all duration-300">
                  <span className="text-xl font-bold text-slate-700 group-hover:text-primary">{category.name}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Products Section */}
        <section id="products" className="py-16 bg-slate-50/50">
          <div className="container">
            <div className="flex items-center justify-between mb-10">
              <h2 className="text-3xl font-bold">أحدث المنتجات</h2>
              <Button variant="link" className="text-primary">عرض الكل</Button>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
        
        {/* Features Section */}
        <section className="py-20 container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-6 rounded-2xl bg-white shadow-sm border">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
              </div>
              <h3 className="text-xl font-bold mb-2">جودة مضمونة</h3>
              <p className="text-muted-foreground">جميع منتجاتنا أصلية 100% وتخضع لفحص الجودة</p>
            </div>
            <div className="p-6 rounded-2xl bg-white shadow-sm border">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              </div>
              <h3 className="text-xl font-bold mb-2">توصيل سريع</h3>
              <p className="text-muted-foreground">شحن سريع لجميع مناطق المملكة خلال 2-4 أيام</p>
            </div>
            <div className="p-6 rounded-2xl bg-white shadow-sm border">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"></path></svg>
              </div>
              <h3 className="text-xl font-bold mb-2">دفع آمن</h3>
              <p className="text-muted-foreground">وسائل دفع متعددة وآمنة تماماً لراحتكم</p>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}
