"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { Heart } from "lucide-react"

import { MasonryGrid } from "@/components/ui/image-testimonial-grid"
import { Reveal } from "@/components/invitation/reveal"

const photos = [
  {
    src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&h=1000&q=80",
    width: 800,
    height: 1000,
    caption: "Chasing winters together",
  },
  {
    src: "https://images.unsplash.com/photo-1605292356183-a77d0a9c9d1d?auto=format&fit=crop&w=800&h=600&q=80",
    width: 800,
    height: 600,
    caption: "Lit up by love",
  },
  {
    src: "https://images.unsplash.com/photo-1494500764479-0c8f2919a3d8?auto=format&fit=crop&w=800&h=1000&q=80",
    width: 800,
    height: 1000,
    caption: "Golden hour, every hour",
  },
  {
    src: "https://images.unsplash.com/photo-1444464666168-49d633b86797?auto=format&fit=crop&w=800&h=600&q=80",
    width: 800,
    height: 600,
    caption: "Wild and free, together",
  },
]

function getColumns(width: number) {
  if (width < 1024) return 2
  return 3
}

function PhotoCard({ photo }: { photo: (typeof photos)[number] }) {
  const [failed, setFailed] = useState(false)

  return (
    <div
      className="group relative overflow-hidden rounded-2xl ring-1 ring-accent/25 transition-transform duration-300 ease-out hover:scale-[1.02]"
      style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
    >
      {failed ? (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#eadfc2] via-[#e5decb] to-[#c9d3c4]">
          <Heart className="size-8 text-primary/40" strokeWidth={1.25} />
        </div>
      ) : (
        <Image
          src={photo.src}
          alt={photo.caption}
          width={photo.width}
          height={photo.height}
          className="h-full w-full object-cover"
          sizes="(max-width: 1024px) 45vw, 30vw"
          onError={() => setFailed(true)}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/5 to-transparent" />
      <p className="absolute inset-x-0 bottom-0 p-4 font-serif text-base italic text-white drop-shadow-sm sm:text-lg">
        {photo.caption}
      </p>
    </div>
  )
}

export function Gallery() {
  const [columns, setColumns] = useState(2)

  useEffect(() => {
    const handleResize = () => setColumns(getColumns(window.innerWidth))
    handleResize()
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  return (
    <section className="mx-auto max-w-4xl px-6 py-14">
      <Reveal className="text-center">
        <p className="text-sm font-semibold tracking-[0.25em] text-accent uppercase sm:text-base">
          Moments We Cherish
        </p>
        <div className="gold-divider mx-auto mt-3 w-12" />
      </Reveal>

      <div className="mt-8">
        <MasonryGrid columns={columns} gap={3}>
          {photos.map((photo) => (
            <PhotoCard key={photo.src} photo={photo} />
          ))}
        </MasonryGrid>
      </div>
    </section>
  )
}
