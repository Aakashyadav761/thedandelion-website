import Image from "next/image";
import Link from "next/link";
import { PortableText, type PortableTextComponents } from "@portabletext/react";
import PhotoCredit from "@/components/guides/PhotoCredit";
import { guideImageUrl } from "@/lib/guides";
import type { Guide, GuidePhoto, PhotoGrid, RouteTable } from "@/lib/types";

function RouteTableBlock({ value }: { value: RouteTable }) {
  if (!value.stops?.length) return null;
  return (
    <figure className="my-8">
      <div className="overflow-x-auto rounded-xl border border-earthen/40 bg-white/50">
        <table className="w-full text-left font-body text-sm text-brown-body">
          <thead className="bg-forest text-cream">
            <tr>
              <th scope="col" className="px-3 sm:px-4 py-3 font-semibold">Place</th>
              <th scope="col" className="px-3 sm:px-4 py-3 font-semibold">Distance</th>
              <th scope="col" className="px-3 sm:px-4 py-3 font-semibold">Driving time</th>
              <th scope="col" className="hidden sm:table-cell px-4 py-3 font-semibold">Good for</th>
            </tr>
          </thead>
          <tbody>
            {value.stops.map((stop) => (
              <tr key={stop._key} className="border-t border-earthen/30 align-top">
                <th scope="row" className="px-3 sm:px-4 py-3 font-semibold text-brown-dark">
                  {/* Where the place has its own Google Maps listing, let the reader
                      open it: a listing carries directions and a call button, which a
                      dropped pin does not. */}
                  {stop.mapLink ? (
                    <a
                      href={stop.mapLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gold-dark underline underline-offset-2 hover:text-brown-dark"
                    >
                      {stop.place}
                    </a>
                  ) : (
                    stop.place
                  )}
                  {stop.goodFor && (
                    <span className="sm:hidden block mt-0.5 font-normal text-xs text-brown-body">
                      {stop.goodFor}
                    </span>
                  )}
                </th>
                <td className="px-3 sm:px-4 py-3 whitespace-nowrap">{stop.distance}</td>
                <td className="px-3 sm:px-4 py-3">{stop.driveTime}</td>
                <td className="hidden sm:table-cell px-4 py-3">{stop.goodFor}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {value.caption && (
        <figcaption className="mt-3 font-body text-xs text-brown-body leading-relaxed">
          {value.caption}
        </figcaption>
      )}
    </figure>
  );
}

function PhotoFigure({ value, inGrid = false }: { value: GuidePhoto; inGrid?: boolean }) {
  if (!value.asset) return null;
  return (
    <figure className={inGrid ? undefined : "my-8"}>
      <Image
        src={guideImageUrl(value, 1400, 933)}
        alt={value.alt ?? ""}
        width={1400}
        height={933}
        className="w-full h-auto rounded-xl"
        sizes={
          inGrid
            ? "(max-width: 640px) 100vw, 352px"
            : "(max-width: 768px) 100vw, 720px"
        }
      />
      <figcaption className="mt-3 font-body text-brown-body">
        {value.title && (
          <span className="block font-semibold text-base text-brown-dark">{value.title}</span>
        )}
        {value.caption && (
          <span className="block text-sm leading-relaxed">{value.caption}</span>
        )}
        {value.credit?.name && (
          <span className="mt-1 block text-xs">
            <PhotoCredit credit={value.credit} />
          </span>
        )}
      </figcaption>
    </figure>
  );
}

function PhotoGridBlock({ value }: { value: PhotoGrid }) {
  if (!value.photos?.length) return null;
  return (
    <div className="my-8 grid gap-x-5 gap-y-8 sm:grid-cols-2">
      {value.photos.map((photo) => (
        <PhotoFigure key={photo._key} value={photo} inGrid />
      ))}
    </div>
  );
}

const LINK_CLASS = "text-gold-dark font-semibold underline underline-offset-2 hover:text-brown-dark";

const components: PortableTextComponents = {
  types: {
    routeTable: RouteTableBlock,
    photo: ({ value }) => <PhotoFigure value={value} />,
    photoGrid: PhotoGridBlock,
  },
  block: {
    normal: ({ children }) => <p className="my-4">{children}</p>,
    h2: ({ children }) => (
      <h2 className="mt-12 mb-4 font-heading text-3xl md:text-4xl text-gold-dark font-medium leading-snug">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="mt-8 mb-2 font-heading text-2xl text-gold-dark font-medium leading-snug">
        {children}
      </h3>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="my-4 pl-5 list-disc marker:text-gold-dark space-y-2">{children}</ul>
    ),
    number: ({ children }) => (
      <ol className="my-4 pl-5 list-decimal marker:text-gold-dark marker:font-semibold space-y-2">
        {children}
      </ol>
    ),
  },
  marks: {
    strong: ({ children }) => <strong className="font-semibold text-brown-dark">{children}</strong>,
    link: ({ children, value }) => {
      const href: string = value?.href ?? "";
      if (href.startsWith("/")) {
        return <Link href={href} className={LINK_CLASS}>{children}</Link>;
      }
      if (!/^(https?:|tel:|mailto:)/.test(href)) return <>{children}</>;
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={LINK_CLASS}>
          {children}
        </a>
      );
    },
  },
};

export default function GuideBody({ body }: { body: Guide["body"] }) {
  return (
    <div className="font-body text-base md:text-[17px] text-brown-body leading-relaxed">
      <PortableText value={body} components={components} />
    </div>
  );
}
