"use client";

import { useRouter } from "next/navigation";
import type { AnchorHTMLAttributes, MouseEvent } from "react";
import { smoothScrollTo } from "@/lib/smoothScroll";

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href: `#${string}`;
};

/**
 * Enlace de anclaje con desplazamiento lento y suave.
 * - Si la sección existe en la página actual, baja hasta ella.
 * - Si no existe (p. ej. en las páginas legales), navega directo a esa
 *   sección del inicio.
 */
export default function SmoothAnchor({ href, onClick, children, ...rest }: Props) {
  const router = useRouter();

  function handleClick(e: MouseEvent<HTMLAnchorElement>) {
    onClick?.(e);
    if (e.defaultPrevented) return;

    const target = document.querySelector(href);
    e.preventDefault();

    if (!target) {
      // Otra página (p. ej. las legales): ir directo a la sección del inicio.
      router.push(`/${href}`);
      return;
    }

    // La URL se actualiza al terminar: si se cambia antes, Next.js salta al ancla.
    smoothScrollTo(target, () => history.replaceState(null, "", href));
  }

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
