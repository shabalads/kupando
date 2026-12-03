import Image from "next/image";
import logo from "../../public/logo.png";

type LogoProps = {
  /** Patička je tmavá – logo dáme na bílou plochu se zaoblenými rohy. */
  onDark?: boolean;
  className?: string;
  priority?: boolean;
};

export default function Logo({ onDark = false, className = "h-12 w-auto sm:h-14", priority = false }: LogoProps) {
  const image = (
    <Image src={logo} alt="Kupando – nákupy bez hranic" priority={priority} sizes="160px" className={className} />
  );

  if (!onDark) return image;

  return <span className="inline-flex rounded-2xl bg-white p-3">{image}</span>;
}
