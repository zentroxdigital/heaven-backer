import { GALLERY_ITEMS,type GalleryItem } from '@/lib/data/gallery-data'
import Image from 'next/image'
import React from 'react'

export default function GallerySection() {
  return (
    <main className="site-container py-14 sm:py-20">
      <div className="mb-10">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
          Our Gallery
        </h1>
        <p className="mt-2 text-sm text-muted-foreground sm:text-base">
          Fresh bakes, custom creations, and kitchen moments.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {GALLERY_ITEMS.map((item: GalleryItem) => (
          <figure
            key={item.id}
            className="group overflow-hidden rounded-2xl border bg-card shadow-sm"
          >
            <div className="relative aspect-[1/1] w-full overflow-hidden bg-muted">
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            {/* <figcaption className="flex items-center justify-between p-4">
              <div>
                <p className="font-bold text-foreground">{item.title}</p>
              </div>
              {item.featured && (
                <span className="rounded-full bg-amber-500/15 px-2.5 py-0.5 text-xs font-semibold text-amber-700 dark:text-amber-300">
                  Featured
                </span>
              )}
            </figcaption> */}
          </figure>
        ))}
      </div>
    </main>
  )
}
