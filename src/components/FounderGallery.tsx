import { FOUNDER_IMAGES } from "@/lib/images";

export function FounderGallery() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {FOUNDER_IMAGES.map((img) => (
        <figure
          key={img.id}
          className="overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:border-slate-300 hover:shadow-md"
        >
          <div className="aspect-[3/4] w-full overflow-hidden bg-slate-100">
            <img
              src={img.path}
              alt={img.alt}
              width={img.width}
              height={img.height}
              loading="lazy"
              className="h-full w-full object-cover object-top"
            />
          </div>
          <figcaption className="p-4">
            <p className="text-xs font-semibold text-blue-700">{img.category}</p>
            <h3 className="mt-1 text-sm font-semibold text-slate-900">
              {img.title}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              {img.caption}
            </p>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
