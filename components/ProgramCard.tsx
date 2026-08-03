import Image from "next/image";
import Link from "next/link";

export type Program = {
  image: string;
  alt: string;
  tag: string;
  title: string;
  body: string;
};

export default function ProgramCard({ image, alt, tag, title, body }: Program) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover">
      <div className="relative h-[220px] w-full overflow-hidden">
        <Image
          src={image}
          alt={alt}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col p-7">
        <span className="inline-flex w-fit rounded-full bg-gold px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-navy">
          {tag}
        </span>

        <h3 className="mt-4 font-display text-3xl leading-none tracking-wide text-navy">
          {title}
        </h3>

        <p className="mt-3 flex-1 text-[15px] leading-relaxed text-navy/70">{body}</p>

        <Link
          href="#join"
          className="mt-6 inline-flex w-fit items-center gap-1.5 text-sm font-semibold uppercase tracking-[0.12em] text-clubblue transition-colors hover:text-teal"
        >
          Register Interest
          <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
            →
          </span>
        </Link>
      </div>
    </article>
  );
}
