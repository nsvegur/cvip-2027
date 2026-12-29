import Image from "next/image";

export function PageHeader({
  eyebrow,
  title,
  description,
  image = "/images/campus-entrance.jpg",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  image?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-deep text-white">
      <Image src={image} alt="" fill sizes="100vw" className="-z-20 object-cover object-center opacity-40" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-deep via-navy-deep/85 to-navy-deep/40" />
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        {eyebrow && (
          <p className="mb-3 text-lg font-medium tracking-[0.18em] text-sky-300 uppercase">{eyebrow}</p>
        )}
        <h1 className="text-4xl font-semibold sm:text-5xl">{title}</h1>
        {description && <p className="mt-4 max-w-3xl text-xl text-white/80">{description}</p>}
      </div>
    </section>
  );
}
