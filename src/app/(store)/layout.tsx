import { StoreProvider } from "@/components/store";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";

export const dynamic = "force-dynamic";

export default function StoreLayout({ children }: { children: React.ReactNode }) {
  return (
    <StoreProvider>
      <div className="bg-ink py-2.5 text-center text-[11px] uppercase tracking-[0.22em] text-cream">
        Complimentary delivery over $150 &nbsp;·&nbsp; Cash on delivery
      </div>
      <Header />
      <main>{children}</main>
      <Footer />
      <CartDrawer />
    </StoreProvider>
  );
}
