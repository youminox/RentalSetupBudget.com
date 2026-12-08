import Link from "next/link";

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`inline-flex items-center gap-2.5 no-underline group ${className}`}>
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-rsbemerald to-rsbdeep text-white font-display font-extrabold text-base shadow-sm group-hover:scale-105 transition-transform">
        R$
      </span>
      <span className="font-display font-extrabold tracking-tight text-rsbink text-lg">
        RentalSetup<span className="text-rsbemerald">Budget</span>
      </span>
    </Link>
  );
}
