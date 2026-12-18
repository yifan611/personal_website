import { forwardRef, type AnchorHTMLAttributes } from "react";
import { Link } from "wouter";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
};

export const SiteLink = forwardRef<HTMLAnchorElement, Props>(function SiteLink(
  { href, ...props },
  ref,
) {
  const external = /^(https?:|mailto:)/.test(href);
  if (external || href.startsWith("#")) {
    return <a ref={ref} href={href} {...props} />;
  }
  return <Link ref={ref} href={href} {...props} />;
});
