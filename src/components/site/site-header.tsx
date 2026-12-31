"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { MenuIcon } from "lucide-react";

import { Button, buttonVariants } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Wordmark } from "@/components/site/wordmark";
import { nav, site } from "@/lib/site";
import { cn } from "@/lib/utils";

const flatLink =
  "inline-flex h-11 items-center rounded-lg px-2 text-[0.9rem] font-medium whitespace-nowrap 2xl:text-base transition-colors hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 outline-none";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/75">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3" aria-label="CVIP 2027 home">
          <Image
            src="/images/emblem.png"
            alt=""
            width={40}
            height={40}
            className="size-10 rounded-full"
            priority
          />
          <Wordmark />
        </Link>

        <NavigationMenu className="hidden shrink-0 xl:flex" align="end">
          <NavigationMenuList className="gap-0">
            {nav.map((item) =>
              item.children ? (
                <NavigationMenuItem key={item.label}>
                  <NavigationMenuTrigger
                    className={cn(
                      item.children.some((c) => c.href === pathname) && "text-primary",
                    )}
                  >
                    {item.label}
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-80 gap-0.5 p-1">
                      {item.children.map((c) => (
                        <li key={c.href}>
                          <NavigationMenuLink
                            render={
                              c.external ? (
                                <a href={c.href} target="_blank" rel="noreferrer" />
                              ) : (
                                <Link href={c.href} />
                              )
                            }
                            active={pathname === c.href}
                            className="p-2.5 font-medium"
                          >
                            {c.label}
                          </NavigationMenuLink>
                        </li>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              ) : (
                <NavigationMenuItem key={item.label}>
                  <Link
                    href={item.href!}
                    aria-current={pathname === item.href ? "page" : undefined}
                    className={cn(
                      flatLink,
                      pathname === item.href && "text-primary",
                    )}
                  >
                    {item.label}
                  </Link>
                </NavigationMenuItem>
              ),
            )}
          </NavigationMenuList>
        </NavigationMenu>

        <div className="flex items-center gap-2">
          <Link
            href="/registration"
            className={cn(buttonVariants({ size: "lg" }), "hidden sm:inline-flex xl:hidden")}
          >
            Register
          </Link>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              render={
                <Button variant="outline" size="icon-lg" className="xl:hidden" aria-label="Open menu" />
              }
            >
              <MenuIcon />
            </SheetTrigger>
            <SheetContent side="right" className="w-80 overflow-y-auto">
              <SheetHeader>
                <SheetTitle>CVIP 2027</SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-4 px-4 pb-6" aria-label="Mobile">
                {nav.map((item) =>
                  item.children ? (
                    <div key={item.label} className="flex flex-col gap-1">
                      <p className="px-2 text-base font-semibold tracking-wider text-muted-foreground uppercase">
                        {item.label}
                      </p>
                      {item.children.map((c) => (
                        <Link
                          key={c.href}
                          href={c.href}
                          onClick={() => setOpen(false)}
                          {...(c.external ? { target: "_blank", rel: "noreferrer" } : {})}
                          className={cn(
                            "rounded-lg px-2 py-2 text-lg font-medium hover:bg-muted",
                            pathname === c.href && "bg-muted text-primary",
                          )}
                        >
                          {c.label}
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <Link
                      key={item.label}
                      href={item.href!}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "rounded-lg px-2 py-2 text-lg font-medium hover:bg-muted",
                        pathname === item.href && "bg-muted text-primary",
                      )}
                    >
                      {item.label}
                    </Link>
                  ),
                )}
                <Link
                  href="/registration"
                  onClick={() => setOpen(false)}
                  className={cn(buttonVariants({ size: "lg" }), "mt-2 h-10")}
                >
                  Register
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
