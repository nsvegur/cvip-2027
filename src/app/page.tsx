import Image from "next/image";
import Link from "next/link";
import {
  ArrowRightIcon,
  CalendarIcon,
  GraduationCapIcon,
  MapPinIcon,
  MailIcon,
  BookOpenIcon,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Countdown } from "@/components/site/countdown";
import { Section, SectionHeading } from "@/components/site/section";
import { pastEditions, site, tracks } from "@/lib/site";
import { cn } from "@/lib/utils";

const facts = [
  { icon: CalendarIcon, label: "Dates", value: site.dates },
  { icon: MapPinIcon, label: "Venue", value: "IIT Indore, Madhya Pradesh" },
  {
    icon: GraduationCapIcon,
    label: "Edition",
    value: "12th in the CVIP series",
  },
  {
    icon: BookOpenIcon,
    label: "Proceedings",
    value: "Details to be announced",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy-deep text-white">
        <Image
          src="/images/campus-entrance.jpg"
          alt="IIT Indore main entrance at twilight"
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover object-center"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-deep/95 via-navy-deep/75 to-navy-deep/30" />
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-[1.2fr_1fr] lg:px-8 lg:py-32">
          <div className="min-w-0 space-y-7">
            <Badge className="h-auto max-w-full border-white/25 bg-white/10 px-3 py-1.5 text-left leading-snug whitespace-normal text-white">
              {site.edition} International Conference
            </Badge>
            <h1 className="text-5xl leading-[1.05] font-semibold sm:text-6xl lg:text-7xl">
              CVIP <span className="text-sky-300">2027</span>
            </h1>
            <p className="max-w-xl text-xl text-white/85 sm:text-2xl">
              {site.fullName}
            </p>
            <p className="flex flex-wrap items-center gap-x-5 gap-y-2 text-white/85">
              <span className="inline-flex items-center gap-2">
                <CalendarIcon className="size-4" />
                {site.dates}
              </span>
              <span className="inline-flex items-center gap-2">
                <MapPinIcon className="size-4" />
                {site.city}
              </span>
            </p>
            <Countdown target={site.start} />
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/call-for-papers"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "h-11 bg-white px-5 text-navy hover:bg-white/90",
                )}
              >
                Call for papers <ArrowRightIcon />
              </Link>
              <Link
                href="/venue"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "h-11 border-white/40 bg-transparent px-5 text-white hover:bg-white/10 hover:text-white",
                )}
              >
                Venue & travel
              </Link>
            </div>
          </div>
          <div className="hidden justify-self-end lg:block">
            <div className="rotate-1 rounded-3xl bg-white p-4 shadow-2xl ring-1 ring-white/30">
              <Image
                src="/images/cvip-2027-logo.png"
                alt="CVIP 2027 IIT Indore, 8 to 11 December 2027"
                width={520}
                height={173}
                className="h-auto w-[30rem] max-w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Quick facts */}
      <section className="relative z-10 -mt-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Card className="grid gap-0 bg-card py-0 shadow-lg sm:grid-cols-2 xl:grid-cols-4 xl:divide-x [&>div]:border-b [&>div]:last:border-b-0 sm:[&>div:nth-last-child(-n+2)]:border-b-0 xl:[&>div]:border-b-0">
            {facts.map((f) => (
              <div key={f.label} className="flex items-start gap-3 p-5">
                <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
                  <f.icon className="size-5" />
                </span>
                <div>
                  <p className="text-base font-semibold tracking-wider text-muted-foreground uppercase">
                    {f.label}
                  </p>
                  <p className="font-medium">{f.value}</p>
                </div>
              </div>
            ))}
          </Card>
        </div>
      </section>

      {/* Introduction */}
      <Section>
        <SectionHeading eyebrow="Welcome" title="Introduction" className="mb-6" />
        <p className="max-w-5xl text-lg leading-relaxed text-muted-foreground">
          CVIP 2027, the 12th International Conference on Computer Vision &amp;
          Image Processing will be held at Indian Institute of Technology Indore
          (IIT Indore), Indore, Madhya Pradesh, India from December 8–11, 2027.
          CVIP is a premier annual conference focused on Computer Vision and
          Image Processing. It provides a great platform for students, and
          people across academia and industry to present their research results
          and foster collaborations. Previous editions of CVIP were held at NIT
          Calicut (2026), IIT Ropar (2025), IIITDM Kancheepuram (2024), IIT
          Jammu (2023), VNIT Nagpur (2022), IIT Ropar (2021), IIIT Allahabad
          (2020), MNIT Jaipur (2019), IIITDM Jabalpur (2018), and IIT Roorkee
          (2017 and 2016). Papers in the main technical program must describe
          high-quality original research. Prospective authors are invited to
          submit their original research contribution in the following tracks:
        </p>
        <div className="mt-10 rounded-2xl bg-muted/70 p-6 sm:p-10">
          <h3 className="mb-8 text-center text-2xl font-semibold text-primary sm:text-3xl">
            Conference Tracks
          </h3>
          <ul className="gap-y-3 text-lg text-foreground/85 md:columns-2 md:gap-x-12">
            {tracks.map((t) => (
              <li key={t} className="mb-3 flex break-inside-avoid gap-3">
                <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Host institute */}
      <Section tone="navy">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-xl ring-1 ring-white/15">
            <Image
              src="/images/auditorium.jpg"
              alt="Lecture hall with tiered seating at IIT Indore"
              fill
              sizes="(min-width:1024px) 40vw, 90vw"
              className="object-cover"
            />
          </div>
          <div>
            <SectionHeading
              inverted
              eyebrow="Host institute"
              title="Indian Institute of Technology Indore"
              className="mb-6"
            />
            <div className="space-y-4 text-lg leading-relaxed text-white/80">
              <p>
                IIT Indore is one of the second-generation Indian Institutes of
                Technology, set on a modern campus at Simrol on the Khandwa
                Road. Indore is a city known for its food, culture and strong
                connectivity.
              </p>
              <p>
                The campus offers large auditoriums and a central Learning
                Resource Centre, all within one campus.
              </p>
            </div>
            <Link
              href="/venue"
              className={cn(
                buttonVariants({ size: "lg" }),
                "mt-8 h-10 bg-white px-4 text-navy hover:bg-white/90",
              )}
            >
              Plan your visit <ArrowRightIcon />
            </Link>
          </div>
        </div>
      </Section>

      {/* History */}
      <Section>
        <SectionHeading
          eyebrow="History"
          title="CVIP over the years"
          description="CVIP moves to a new host institute each year. Here is every edition since 2016."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Card className="border-primary/30 bg-primary/5 sm:col-span-2 lg:col-span-3">
            <CardHeader>
              <div className="flex flex-wrap items-center gap-2">
                <Badge>Upcoming</Badge>
                <CardTitle>
                  2027 · {site.edition} edition · {site.host}
                </CardTitle>
              </div>
              <CardDescription>
                {site.city} · {site.dates}
              </CardDescription>
            </CardHeader>
          </Card>
          {pastEditions.map((e) => (
            <Card key={e.year}>
              <CardHeader>
                <CardTitle>
                  {e.year} · {e.edition} edition
                </CardTitle>
                <CardDescription>
                  {e.host}, {e.place}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
        <Link
          href="/past-editions"
          className={cn(
            buttonVariants({ variant: "outline", size: "lg" }),
            "mt-8 h-10 px-4",
          )}
        >
          All past editions <ArrowRightIcon />
        </Link>
      </Section>

      {/* Contact */}
      <Section id="contact" tone="muted">
        <SectionHeading eyebrow="Get in touch" title="Contact Us" />
        <div className="grid gap-5 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPinIcon className="size-5 text-primary" /> Address
              </CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              CVIP 2027 Organising Committee
              <br />
              {site.address}
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MailIcon className="size-5 text-primary" /> Email
              </CardTitle>
            </CardHeader>
            <CardContent>
              <a
                className="font-medium text-primary underline-offset-4 hover:underline"
                href={`mailto:${site.email}`}
              >
                {site.email}
              </a>
            </CardContent>
          </Card>
        </div>
      </Section>
    </>
  );
}
