import Link from "next/link";
export default function NotFound() {
  return (
    <div className="py-40 text-center">
      <p className="display text-6xl">Piece not found</p>
      <Link href="/shop" className="link-u mt-8 inline-block">Back to shop</Link>
    </div>
  );
}
