import Image from "next/image";
import Link from "next/link";
import {
  ArrowRightIcon,
  CalendarIcon,
  GraduationCapIcon,
  MapPinIcon,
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
import { pastEditions, site, topics } from "@/lib/site";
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

      {/* About */}
      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="About the conference"
              title="A meeting place for India's vision community"
              className="mb-6"
            />
            <div className="space-y-4 text-lg leading-relaxed text-muted-foreground">
              <p>
                CVIP is an annual international conference that brings together
                researchers, students, practitioners and industry from across
                India and abroad to present and discuss advances in computer
                vision, image processing and allied areas of artificial
                intelligence.
              </p>
              <p>
                In December 2027 the twelfth edition comes to {site.host}, on
                its Simrol campus in Indore, for four days of keynotes,
                technical sessions, tutorials and conversation.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/about"
                className={cn(buttonVariants({ size: "lg" }), "h-10 px-4")}
              >
                Learn more
              </Link>
              <Link
                href="/committee"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "h-10 px-4",
                )}
              >
                Meet the committee
              </Link>
            </div>
          </div>
          <div className="relative grid grid-cols-2 gap-4">
            <div className="relative col-span-2 aspect-[16/9] overflow-hidden rounded-2xl shadow-md">
              <Image
                src="/images/lrc-facade.jpg"
                alt="Learning Resource Centre, IIT Indore"
                fill
                sizes="(min-width:1024px) 40vw, 90vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-md">
              <Image
                src="/images/nalanda.jpg"
                alt="Nalanda Auditorium"
                fill
                sizes="(min-width:1024px) 20vw, 45vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-md">
              <Image
                src="/images/pod.jpg"
                alt="Residential PODs reflected in water"
                fill
                sizes="(min-width:1024px) 20vw, 45vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </Section>

      {/* Scope */}
      <Section tone="muted">
        <SectionHeading
          eyebrow="Scope"
          title="Research areas of interest"
          description="CVIP welcomes original work across the breadth of computer vision and image processing. The final list of topics and tracks will be confirmed in the call for papers."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {topics.map((t) => (
            <Card key={t.title}>
              <CardHeader>
                <CardTitle>{t.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2.5 text-lg text-muted-foreground">
                  {t.items.map((i) => (
                    <li key={i} className="flex gap-2">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                      {i}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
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
                IIT Indore is one of the newer Indian Institutes of Technology,
                set on a modern campus at Simrol on the Khandwa Road outside
                Indore, a city known for its food, culture and strong
                connectivity.
              </p>
              <p>
                The campus offers large auditoriums, and a central Learning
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
          description="From Nagpur to Calicut, CVIP moves to a new host institute each year. Here are the most recent editions."
        />
        <ol className="relative space-y-4 border-l-2 border-primary/20 pl-6 sm:pl-8">
          <li className="relative">
            <span className="absolute top-6 -left-[calc(1.5rem+7px)] size-3 rounded-full bg-primary ring-4 ring-primary/20 sm:-left-[calc(2rem+7px)]" />
            <Card className="border-primary/30 bg-primary/5">
              <CardHeader>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge>Upcoming</Badge>
                  <CardTitle>2027 · {site.edition} edition</CardTitle>
                </div>
                <CardDescription>
                  {site.host} · {site.dates}
                </CardDescription>
              </CardHeader>
            </Card>
          </li>
          {pastEditions.map((e) => (
            <li key={e.year} className="relative">
              <span className="absolute top-6 -left-[calc(1.5rem+5px)] size-2.5 rounded-full bg-primary/40 sm:-left-[calc(2rem+5px)]" />
              <Card>
                <CardHeader>
                  <CardTitle>
                    {e.year} · {e.edition} edition
                  </CardTitle>
                  <CardDescription>
                    {e.host}, {e.place}
                    {e.dates ? ` · ${e.dates}` : ""}
                  </CardDescription>
                </CardHeader>
              </Card>
            </li>
          ))}
        </ol>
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
    </>
  );
}
