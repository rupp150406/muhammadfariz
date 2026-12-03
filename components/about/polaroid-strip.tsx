"use client";

import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import Image from "next/image";
import { useRef, useSyncExternalStore, type ReactNode } from "react";

type Polaroid = {
  id: string;
  rotate: number;
  src: string;
  alt: string;
};

const PHOTOS: Polaroid[] = [
  {
    id: "a",
    rotate: -8,
    src: "https://chwjmwuqdbcmgnascxfg.supabase.co/storage/v1/object/sign/just%20me/Rectangle%2041.webp?token=eyJraWQiOiIwOGQ0ZmUxMi1lYmVhLTQwMTUtODg1NS1hMjQ1NjEyYjU5NzkiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJqdXN0IG1lL1JlY3RhbmdsZSA0MS53ZWJwIiwic2NvcGUiOiJkb3dubG9hZCIsImlhdCI6MTc5NjI4ODIwOCwiZXhwIjoyNDI3MDA4MjA4fQ.cuLlPz_DWClNtm3_M1LHq6f8SVxarfl1sNeEWhddc1A",
    alt: "Polaroid photo 1",
  },
  {
    id: "b",
    rotate: 6,
    src: "https://chwjmwuqdbcmgnascxfg.supabase.co/storage/v1/object/sign/just%20me/Rectangle%2042.webp?token=eyJraWQiOiIwOGQ0ZmUxMi1lYmVhLTQwMTUtODg1NS1hMjQ1NjEyYjU5NzkiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJqdXN0IG1lL1JlY3RhbmdsZSA0Mi53ZWJwIiwic2NvcGUiOiJkb3dubG9hZCIsImlhdCI6MTc5NjI4ODIyMCwiZXhwIjoyNDI3MDA4MjIwfQ.dIpgMcE6bSm4wdaRgIN6T4-RlRTmslwf80e4m9xtmNk",
    alt: "Polaroid photo 2",
  },
  {
    id: "c",
    rotate: -4,
    src: "https://chwjmwuqdbcmgnascxfg.supabase.co/storage/v1/object/sign/just%20me/Rectangle%2043.webp?token=eyJraWQiOiIwOGQ0ZmUxMi1lYmVhLTQwMTUtODg1NS1hMjQ1NjEyYjU5NzkiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJqdXN0IG1lL1JlY3RhbmdsZSA0My53ZWJwIiwic2NvcGUiOiJkb3dubG9hZCIsImlhdCI6MTc5NjI4ODIzMywiZXhwIjoyNDI3MDA4MjMzfQ.HhP54pALcmINF7BnAOwIRPVS8plIaebSkRmdjdF9OCk",
    alt: "Polaroid photo 3",
  },
  {
    id: "d",
    rotate: 7,
    src: "https://chwjmwuqdbcmgnascxfg.supabase.co/storage/v1/object/sign/just%20me/Rectangle%2044.webp?token=eyJraWQiOiIwOGQ0ZmUxMi1lYmVhLTQwMTUtODg1NS1hMjQ1NjEyYjU5NzkiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJqdXN0IG1lL1JlY3RhbmdsZSA0NC53ZWJwIiwic2NvcGUiOiJkb3dubG9hZCIsImlhdCI6MTc5NjI4ODI0NCwiZXhwIjoyNDI3MDA4MjQ0fQ.CljsM_vExi8mAGEQUCGyvfN70P2t4RXDiUI1vxY1GM8",
    alt: "Polaroid photo 4",
  },
  {
    id: "e",
    rotate: -6,
    src: "https://chwjmwuqdbcmgnascxfg.supabase.co/storage/v1/object/sign/just%20me/Rectangle%2045.webp?token=eyJraWQiOiIwOGQ0ZmUxMi1lYmVhLTQwMTUtODg1NS1hMjQ1NjEyYjU5NzkiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJqdXN0IG1lL1JlY3RhbmdsZSA0NS53ZWJwIiwic2NvcGUiOiJkb3dubG9hZCIsImlhdCI6MTc5NjI4ODI1NSwiZXhwIjoyNDI3MDA4MjU1fQ.UpVbiMTiyAHsv8meo5fC-C_P0fsr1cmiT5cd0g2uFdQ",
    alt: "Polaroid photo 5",
  },
  {
    id: "f",
    rotate: 5,
    src: "https://chwjmwuqdbcmgnascxfg.supabase.co/storage/v1/object/sign/just%20me/Rectangle%2046.webp?token=eyJraWQiOiIwOGQ0ZmUxMi1lYmVhLTQwMTUtODg1NS1hMjQ1NjEyYjU5NzkiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJqdXN0IG1lL1JlY3RhbmdsZSA0Ni53ZWJwIiwic2NvcGUiOiJkb3dubG9hZCIsImlhdCI6MTc5NjI4ODI2NSwiZXhwIjoyNDI3MDA4MjY1fQ.Ar6WgLPZKo90q0Dit2sURGl5n3egNQStS22rHlo3thU",
    alt: "Polaroid photo 6",
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;

function PolaroidCard({
  photo,
  index,
}: {
  photo: Polaroid;
  index: number;
}): ReactNode {
  const ref = useRef<HTMLDivElement | null>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 220, damping: 18, mass: 0.6 });
  const sy = useSpring(my, { stiffness: 220, damping: 18, mass: 0.6 });
  const tx = useTransform(sx, (v) => `${v}px`);
  const ty = useTransform(sy, (v) => `${v}px`);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>): void => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    const max = 18;
    const k = 0.25;
    mx.set(Math.max(-max, Math.min(max, dx * k)));
    my.set(Math.max(-max, Math.min(max, dy * k)));
  };

  const handleLeave = (): void => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      initial={{ opacity: 0, y: -120, filter: "blur(18px)", rotate: photo.rotate }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)", rotate: photo.rotate }}
      transition={{
        duration: 0.9,
        delay: 0.05 + index * 0.08,
        ease: EASE,
      }}
      style={{
        x: tx,
        y: ty,
        rotate: photo.rotate,
      }}
      className="relative aspect-[3/4] w-[clamp(6rem,11vw,9rem)] shrink-0 overflow-hidden rounded-2xl border-6 border-neutral-300/40 bg-white p-1.5 dark:border-white/15 dark:bg-neutral-900"
    >
      <div className="relative h-full w-full overflow-hidden rounded-xl bg-neutral-100 dark:bg-neutral-800">
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes="(max-width: 768px) 96px, 144px"
          className="object-cover"
          draggable={false}
          priority={index < 3}
        />
      </div>
    </motion.div>
  );
}

export function PolaroidStrip(): ReactNode {
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  if (!mounted) {
    return <div aria-hidden="true" className="h-[clamp(8rem,15vw,12rem)] w-full" />;
  }

  return (
    <div className="flex flex-wrap w-full items-start justify-center gap-1 px-4 sm:gap-1.5 sm:px-8">
      {PHOTOS.map((photo, i) => (
        <PolaroidCard key={photo.id} photo={photo} index={i} />
      ))}
    </div>
  );
}
