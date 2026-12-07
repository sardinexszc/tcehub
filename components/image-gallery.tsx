'use client';
import { altFor, ratioFor } from '@/lib/photos';
import { useState } from 'react';
import Image from 'next/image';
import dynamic from 'next/dynamic';
const Lightbox = dynamic(() => import('yet-another-react-lightbox'), {
  ssr: false,
});
import 'yet-another-react-lightbox/styles.css';
export function ImageGallery({
  images,
  title,
  masonry = false,
}: {
  images: string[];
  title: string;
  masonry?: boolean;
}) {
  const [index, setIndex] = useState(-1);
  return (
    <>
      <div
        className={
          masonry
            ? 'columns-1 gap-4 sm:columns-2 lg:columns-3'
            : 'grid grid-cols-2 gap-3 md:grid-cols-3 [&>*:first-child]:col-span-2 md:[&>*:first-child]:row-span-2'
        }
      >
        {images.map((src, i) => (
          <button
            key={`${src}-${i}`}
            aria-label={`Open ${title} image ${i + 1}`}
            onClick={() => setIndex(i)}
            style={
              masonry ? { aspectRatio: ratioFor(src) ?? '4 / 3' } : undefined
            }
            className={`group relative block w-full cursor-zoom-in overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] ${masonry ? 'mb-4 break-inside-avoid' : i === 0 ? 'aspect-[4/3] md:aspect-auto' : 'aspect-[4/3]'}`}
          >
            <Image
              src={src}
              alt={altFor(src, `${title}, photo ${i + 1}`)}
              fill
              sizes={
                i === 0 && !masonry
                  ? '(max-width:768px) 100vw, 50vw'
                  : '(max-width:768px) 50vw, 33vw'
              }
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </button>
        ))}
      </div>
      <Lightbox
        open={index >= 0}
        close={() => setIndex(-1)}
        index={index}
        slides={images.map((src, i) => ({
          src,
          alt: altFor(src, `${title}, photo ${i + 1}`),
        }))}
      />
    </>
  );
}
