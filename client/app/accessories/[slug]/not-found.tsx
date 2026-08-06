import Link from "next/link";

export default function ProductNotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center">
      <h1 className="font-serif text-3xl text-neutral-900">
        We couldn&apos;t find that accessory
      </h1>
      <p className="mt-3 text-sm text-neutral-500">
        The product you&apos;re looking for may have been moved or is no
        longer available.
      </p>
      <Link
        href="/accessories"
        className="mt-6 rounded-md bg-amber-600 px-6 py-3 text-sm font-semibold text-white hover:bg-amber-700"
      >
        Back to Accessories
      </Link>
    </div>
  );
}
