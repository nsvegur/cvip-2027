import Image from "next/image";
import Link from "next/link";
import { MailIcon, MapPinIcon } from "lucide-react";

import { Separator } from "@/components/ui/separator";
import { nav, site } from "@/lib/site";

const links = nav.flatMap((n) => (n.children ? n.children : n.href ? [{ label: n.label, href: n.href }] : []));

export function SiteFooter() {
  return (
    <footer className="mt-24 bg-navy-deep text-white/80">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <Image src="/images/emblem.png" alt="" width={44} height={44} className="size-11 rounded-full" />
            <div>
              <p className="text-lg font-semibold text-white">CVIP 2027</p>
              <p className="text-sm">{site.edition} {site.fullName}</p>
            </div>
          </div>
          <p className="max-w-md text-sm leading-relaxed">
            {site.dates}, hosted by the {site.host}.
          </p>
          <ul className="space-y-2 text-sm">
            <li className="flex gap-2"><MapPinIcon className="mt-0.5 size-4 shrink-0" />{site.address}</li>
            <li className="flex gap-2"><MailIcon className="mt-0.5 size-4 shrink-0" />
              <a className="hover:text-white" href={`mailto:${site.email}`}>{site.email}</a>
            </li>
          </ul>
        </div>

        <nav aria-label="Footer" className="md:col-span-1">
          <p className="mb-3 text-sm font-semibold text-white">Explore</p>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm md:grid-cols-1">
            {links.map((l) => (
              <li key={l.href}><Link className="hover:text-white" href={l.href}>{l.label}</Link></li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="mb-3 text-sm font-semibold text-white">Host institute</p>
          <ul className="space-y-2 text-sm">
            <li><a className="hover:text-white" href={site.hostUrl} target="_blank" rel="noreferrer">IIT Indore website</a></li>
            <li><a className="hover:text-white" href="https://cvip2026.nitc.ac.in" target="_blank" rel="noreferrer">CVIP 2026 · NIT Calicut</a></li>
            <li><a className="hover:text-white" href="https://link.springer.com/conference/cvip" target="_blank" rel="noreferrer">Past proceedings (Springer)</a></li>
          </ul>
        </div>
      </div>
      <Separator className="bg-white/10" />
      <div className="mx-auto max-w-7xl px-4 py-5 text-xs text-white/60 sm:px-6 lg:px-8">
        © 2027 CVIP. Hosted by {site.host}.
      </div>
    </footer>
  );
}
