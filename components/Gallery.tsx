import Image from "next/image";

type GalleryItem = {
  src: string;
  alt: string;
  wide?: boolean;
};

const IMAGES: GalleryItem[] = [
  {
    src: "/images/tncc-juniors-batsmen2.jpeg",
    alt: "Tarneit North junior batsmen walking out to the middle",
    wide: true,
  },
  { src: "/images/tncc-juniors2.jpeg", alt: "Junior team celebrating a wicket" },
  {
    src: "/images/tncc-juniors-batsmen1.jpeg",
    alt: "Junior batsman driving through the covers",
  },
  {
    src: "/images/tncc-blast-coaching2.jpg",
    alt: "Cricket Blast coach running a drill with young players",
  },
  { src: "/images/tncc-juniors3.jpeg", alt: "Juniors in a training huddle" },
  {
    src: "/images/tncc-seniors1.jpg",
    alt: "Tarneit North senior side out on the field",
    wide: true,
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="bg-navy py-20 sm:py-24">
      <div className="container-tncc">
        <span className="section-label !text-gold">📸 Life at Tarneit North CC</span>
        <h2 className="section-title text-white">Moments From The Club</h2>

        <div className="mt-10 grid grid-cols-2 gap-[6px] lg:grid-cols-4">
          {IMAGES.map((image) => (
            <div
              key={image.src}
              className={`group relative h-[220px] overflow-hidden ${
                image.wide ? "col-span-2" : "col-span-1"
              }`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-cover transition-all duration-300 group-hover:scale-[1.02] group-hover:opacity-80"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
