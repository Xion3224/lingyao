"use client";

import { useRouter } from "next/navigation";
import { Button, buttonVariants } from "@/components/ui/button";
import type { VariantProps } from "class-variance-authority";
import type { ComponentPropsWithoutRef } from "react";

interface ButtonLinkProps
  extends ComponentPropsWithoutRef<"button">,
    VariantProps<typeof buttonVariants> {
  href: string;
}

export function ButtonLink({ href, children, ...props }: ButtonLinkProps) {
  const router = useRouter();
  return (
    <Button {...props} onClick={() => router.push(href)}>
      {children}
    </Button>
  );
}
