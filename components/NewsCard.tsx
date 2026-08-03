import Image from "next/image";

export type NewsItem = {
  image: string;
  alt: string;
  badge: string;
  title: string;
  body: string;
};

export default function NewsCard({ image, alt, badge, title, body }: NewsItem) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-navy/10 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover">
      <div className="relative h-[180px] w-full overflow-hidden">
        <Image
          src={image}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <span className="inline-flex w-fit rounded-full bg-navy px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-gold">
          {badge}
        </span>

        <h3 className="mt-4 font-display text-2xl leading-tight tracking-wide text-navy">
          {title}
        </h3>

        <p className="mt-3 flex-1 text-[15px] leading-relaxed text-navy/70">{body}</p>
      </div>
    </article>
  );
}
