import { cn } from "@/lib/utils";

interface CliumLogoProps {
  className?: string;
  size?: number;
}

export function CliumLogo({ className, size = 32 }: CliumLogoProps) {
  return (
    <img
      src="/Logo.svg"
      alt="Clium"
      width={size}
      height={size}
      className={cn("flex-shrink-0 object-contain", className)}
    />
  );
}
