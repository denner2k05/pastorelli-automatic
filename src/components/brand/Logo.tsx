import Image from "next/image";

interface LogoProps {
  tone?: "light" | "dark";
  className?: string;
  preload?: boolean;
}

/** Logo oficial Pastorelli Automatic — `dark` = para fundos escuros. */
export function Logo({ tone = "light", className, preload }: LogoProps) {
  return (
    <Image
      className={className}
      src="/images/logo.jpg"
      alt="Pastorelli Automatic"
      width={777}
      height={354}
      preload={preload}
      sizes="220px"
      quality={90}
    />
  );
}
