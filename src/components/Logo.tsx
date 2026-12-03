import React from "react";

interface LogoProps {
  size?: number;
  showText?: boolean;
}

export function Logo({ size = 40, showText = true }: LogoProps) {
  return (
    <img
      className={showText ? "brand-logo" : "brand-symbol"}
      src={showText ? "/brand/logo.svg" : "/brand/symbol.svg"}
      alt="KINGSLITYC"
      width={showText ? 205 : size}
      height={size}
    />
  );
}
