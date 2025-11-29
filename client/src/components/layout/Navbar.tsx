import { Link } from "wouter";
import { ShoppingCart, User, Search, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useCart } from "@/lib/cart-context";

export function Navbar() {
  const { items } = useCart();
  // Use typed item from context
  const itemCount = items.reduce((sum: number, item) => sum + item.quantity, 0);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-6 md:gap-10">
          <Link href="/">
            <a className="flex items-center space-x-2 space-x-reverse">
              <span className="text-2xl font-bold text-primary">المتجر العربي</span>
            </a>
          </Link>
          <nav className="hidden md:flex gap-6">
            <Link href="/"><a className="text-sm font-medium transition-colors hover:text-primary">الرئيسية</a></Link>
            <Link href="/#products"><a className="text-sm font-medium transition-colors hover:text-primary">المنتجات</a></Link>
            <Link href="/#categories"><a className="text-sm font-medium transition-colors hover:text-primary">التصنيفات</a></Link>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden md:flex relative w-full max-w-sm items-center">
            <Input type="search" placeholder="بحث عن منتج..." className="pl-8 pr-4" />
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          </div>
          
          <Link href="/cart">
            <a className="relative">
              <Button variant="ghost" size="icon" className="hover:bg-primary/10 hover:text-primary">
                <ShoppingCart className="h-5 w-5" />
                {itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white">
                    {itemCount}
                  </span>
                )}
              </Button>
            </a>
          </Link>

          <Link href="/admin/login">
             <a>
              <Button variant="ghost" size="icon" className="hover:bg-primary/10 hover:text-primary">
                <User className="h-5 w-5" />
              </Button>
            </a>
          </Link>

          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <nav className="flex flex-col gap-4 mt-8">
                  <Link href="/"><a className="text-lg font-medium">الرئيسية</a></Link>
                  <Link href="/#products"><a className="text-lg font-medium">المنتجات</a></Link>
                  <Link href="/#categories"><a className="text-lg font-medium">التصنيفات</a></Link>
                  <Link href="/cart"><a className="text-lg font-medium">سلة المشتريات</a></Link>
                  <Link href="/admin/login"><a className="text-lg font-medium">دخول المدير</a></Link>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
