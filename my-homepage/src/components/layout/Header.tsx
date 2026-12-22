import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/common";
import { ButtonLink } from "@/components/ui";
import { NAV_ITEMS, SITE, STORE } from "@/constants";
import { MobileNav } from "./MobileNav";

const ICON_ACTIONS = [
  { name: "search", label: "Search", hideOnSmall: true },
  { name: "user", label: "Account", hideOnSmall: true },
  { name: "heart", label: "Wishlist", hideOnSmall: true },
  { name: "bag", label: "Shopping bag", hideOnSmall: false },
] as const;

export function Header() {
  return (
    <header className="sticky top-0 z-40 bg-white">
      <Container className="relative flex h-[88px] items-center gap-6">
        <Link href="/" aria-label={`${SITE.name} home`} className="shrink-0">
          <Image src="/images/brand/logo.png" alt={SITE.name} width={348} height={248} preload className="h-[72px] w-auto" />
        </Link>

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-[26px]">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="group flex flex-col gap-[3px] text-[13.5px] font-medium leading-5">
                  {item.label}
                  <span className="h-0.5 w-full bg-gold-600 opacity-0 transition-opacity group-hover:opacity-100" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-6">
          {ICON_ACTIONS.map((icon) => (
            <button
              key={icon.name}
              type="button"
              aria-label={icon.label}
              className={`size-[42px] items-center justify-center ${icon.hideOnSmall ? "hidden sm:flex" : "flex"}`}
            >
              <Image src={`/icons/${icon.name}.svg`} alt="" width={22} height={22} />
            </button>
          ))}
          {/* Visibility lives on wrappers because the button sets its own display */}
          <div className="hidden min-[1400px]:block">
            <ButtonLink href={`tel:${STORE.phone}`} variant="inkOutline">
              Call us
            </ButtonLink>
          </div>
          <div className="hidden sm:block">
            <ButtonLink href="/#fitting">Book fitting</ButtonLink>
          </div>
          <MobileNav items={NAV_ITEMS} />
        </div>
      </Container>
    </header>
  );
}
