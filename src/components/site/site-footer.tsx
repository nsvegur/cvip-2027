import Image from "next/image";
import Link from "next/link";
import { MailIcon, MapPinIcon } from "lucide-react";

import { Separator } from "@/components/ui/separator";
import { Wordmark } from "@/components/site/wordmark";
import { nav, site } from "@/lib/site";

const links = nav.flatMap((n) => (n.children ? n.children : n.href ? [{ label: n.label, href: n.href }] : []));

export function SiteFooter() {
  return (
    <footer className="bg-navy-deep text-white/80">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-[1.3fr_1.2fr_1fr] lg:px-8">
        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <Image src="/images/emblem.png" alt="" width={56} height={56} className="size-14 rounded-full" />
            <Wordmark className="text-[2rem]" top="text-white" bottom="text-sky-300" />
          </div>
          <p className="max-w-md text-lg leading-relaxed">
            {site.edition} {site.fullName}. {site.dates}, hosted by the {site.host}.
          </p>
          <ul className="space-y-3 text-lg">
            <li className="flex gap-3"><MapPinIcon className="mt-1 size-5 shrink-0" />{site.address}</li>
            <li className="flex gap-3"><MailIcon className="mt-1 size-5 shrink-0" />
              <a className="hover:text-white" href={`mailto:${site.email}`}>{site.email}</a>
            </li>
          </ul>
        </div>

        <nav aria-label="Footer">
          <p className="mb-4 text-lg font-semibold text-white">Explore</p>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-3 text-lg">
            {links.map((l) => (
              <li key={l.href}><Link className="hover:text-white" href={l.href}>{l.label}</Link></li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="mb-4 text-lg font-semibold text-white">Resources</p>
          <ul className="space-y-3 text-lg">
            <li><a className="hover:text-white" href={site.hostUrl} target="_blank" rel="noreferrer">IIT Indore website</a></li>
            <li><a className="hover:text-white" href="https://link.springer.com/conference/cvip" target="_blank" rel="noreferrer">Past proceedings (Springer)</a></li>
          </ul>
        </div>
      </div>
      <Separator className="bg-white/10" />
      <div className="mx-auto max-w-7xl px-4 py-6 text-base text-white/60 sm:px-6 lg:px-8">
        © 2027 CVIP · Hosted by {site.host}
      </div>
    </footer>
  );
}
