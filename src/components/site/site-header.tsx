import Link from "next/link";
import { Logo, onMenuBaseline } from "@/components/brand/logo";
import { ButtonLink } from "@/components/ui/button-link";
import { navigation } from "@/content/navigation";
import { DesktopNav } from "./desktop-nav";
import { MobileNav } from "./mobile-nav";

/** The white header: logo, the menus, and the call to action. It sticks to the top. */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/95 backdrop-blur-md supports-backdrop-filter:bg-paper/85">
      <div className="mx-auto box-content flex h-(--header-h) max-w-site items-center gap-6 px-gutter xl:gap-10">
        <Link href="/" aria-label={navigation.homeLabel} className={`-m-1 flex shrink-0 items-center p-1 text-[1.625rem] leading-none sm:text-[1.875rem] nav:text-[1.625rem] xl:text-[1.875rem] ${onMenuBaseline}`}>
          <Logo />
        </Link>
        <DesktopNav />
        <div className="ms-auto flex items-center gap-2">
          <ButtonLink href={navigation.cta.href} size="small" className="max-sm:hidden">
            {navigation.cta.label}
          </ButtonLink>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
