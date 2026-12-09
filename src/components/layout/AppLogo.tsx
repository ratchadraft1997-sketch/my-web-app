import Image from "next/image";

interface AppLogoProps {
  size: number;
}

export function AppLogo({ size }: AppLogoProps) {
  return (
    <Image
      src="/icon.svg"
      alt="Nakhon Nayok Trip"
      width={size}
      height={size}
      className="shrink-0 rounded-xl shadow-sm"
      priority
    />
  );
}
