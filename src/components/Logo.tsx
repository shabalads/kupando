import Image from "next/image";

export default function Logo({ footer = false }: { footer?: boolean }) {
  return (
    <span className={`inline-flex shrink-0 items-center ${footer ? "rounded-xl bg-white p-2" : ""}`}>
      <Image
        src="/logo.png"
        alt="Kupando"
        width={2000}
        height={2000}
        priority={!footer}
        className="h-20 w-20 object-contain sm:h-24 sm:w-24 lg:h-28 lg:w-28"
      />
    </span>
  );
}
