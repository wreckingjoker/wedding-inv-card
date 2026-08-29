"use client"

import Image from "next/image"
import { motion } from "framer-motion"

import { coupleData } from "@/lib/couple-data"
import { CornerSparkles } from "@/components/invitation/sparkles"

export function Hero() {
  return (
    <section className="relative flex flex-col items-center px-6 pt-16 pb-10 text-center sm:pt-24">
      <CornerSparkles />
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative mx-auto w-full max-w-md aspect-[564/823]"
      >
        <Image
          src="/wedding-card-bgm1.jpg"
          alt=""
          fill
          priority
          className="object-contain"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-10 py-16 sm:gap-5">
          <p className="max-w-[15rem] text-xs tracking-[0.15em] text-foreground/70 uppercase sm:max-w-[17rem]">
            {coupleData.tagline}
          </p>
          <h1 className="font-serif text-4xl leading-tight text-primary sm:text-5xl">
            {coupleData.partnerOne}
            <span className="mx-3 italic text-accent">&amp;</span>
            {coupleData.partnerTwo}
          </h1>
          <div className="gold-divider w-16" />
          <p className="font-serif text-lg text-foreground sm:text-xl">
            {coupleData.weddingDateLabel}
          </p>
        </div>
      </motion.div>
    </section>
  )
}
