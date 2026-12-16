import CheckoutForm from "@/components/CheckoutForm";

export const metadata = { title: "Checkout" };

export default function Checkout() {
  return (
    <div className="mx-auto max-w-[1300px] px-5 pb-8 pt-14 md:px-10 md:pt-20">
      <h1 className="display mb-14 text-6xl md:text-7xl">Checkout</h1>
      <CheckoutForm />
    </div>
  );
}
