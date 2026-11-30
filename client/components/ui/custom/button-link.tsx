import React from "react";
import { Button } from "../button";
import Link from "next/link";
import { cn } from "@/lib/utils";

type Props = React.HTMLAttributes<HTMLButtonElement> & {
  href: string;
  children?: React.ReactNode;
};

export function ButtonLink({ href, children, className }: Props) {
  return (
    <Button
      aria-label="button-link"
      className={cn(className, "uppercase font-bold !justify-start")}
      variant={"link"}
    >
      <Link aria-label={`Link to ${href}`} href={href}>
        {children}
      </Link>
    </Button>
  );
}

export function ReadMoreLink({ href, className }: Props) {
  return (
    <Button
      aria-label="read-more-button"
      className={cn(
        className,
        "uppercase mt-6 font-extrabold text-primary max-w-[300px]",
      )}
      variant={"default"}
    >
      <Link href={href}>ZOBACZ WIĘCEJ</Link>
    </Button>
  );
}
