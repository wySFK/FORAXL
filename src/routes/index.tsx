import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Pause, Play } from "lucide-react";
import photo1 from "@/assets/photo1.jpg";
import photo2 from "@/assets/photo2.jpg";
import photo3 from "@/assets/photo3.jpg";
import photo4 from "@/assets/photo4.jpg";
import photo5 from "@/assets/photo5.jpg";
import photo6 from "@/assets/photo6.jpg";
import musicUrl from "../../eraserheads.mp3?url";

export const Route = createFileRoute("/")({
  component: Index,
});

// Positions chosen so photos sit OUTSIDE the letter, peeking around it
const photos = [
  { src: photo1, x: "-36vw", y: "-32vh", rot: -16 },
  { src: photo2, x: "30vw", y: "-32vh", rot: 13 },
  { src: photo3, x: "-38vw", y: "-2vh", rot: -7 },
  { src: photo4, x: "40vw", y: "0vh", rot: 9 },
  { src: photo5, x: "-34vw", y: "26vh", rot: 12 },
  { src: photo6, x: "30vw", y: "28vh", rot: -10 },
];

const MUSIC_URL = musicUrl;

function Index() {
  const [opened, setOpened] = useState(false);
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (!opened) {
      audioRef.current?.pause();
      setPlaying(false);
    }
  }, [opened]);

  const togglePlay = async () => {
    const a = audioRef.current;
    if (!a) return;
    if (a.paused) {
      try {
        await a.play();
        setPlaying(true);
      } catch {
        setPlaying(false);
      }
    } else {
      a.pause();
      setPlaying(false);
    }
  };

  const openLetter = async () => {
    setOpened(true);
    const a = audioRef.current;
    if (!a) return;
    try {
      await a.play();
      setPlaying(true);
    } catch {
      setPlaying(false);
    }
  };

  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-black text-amber-50">
      {/* ambient background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(180,140,80,0.18),transparent_60%)]" />
        <div className="absolute inset-0 opacity-[0.08] [background-image:radial-gradient(rgba(255,255,255,0.6)_1px,transparent_1px)] [background-size:3px_3px]" />
      </div>

      {/* Scattered photos */}
      <AnimatePresence>
        {opened &&
          photos.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.2, x: 0, y: 0, rotate: 0 }}
              animate={{
                opacity: 1,
                scale: 1,
                x: p.x,
                y: p.y,
                rotate: p.rot,
              }}
              transition={{
                delay: 0.5 + i * 0.1,
                type: "spring",
                stiffness: 70,
                damping: 13,
              }}
              whileHover={{ scale: 1.15, rotate: 0, zIndex: 60 }}
              className="absolute left-1/2 top-1/2 z-40 -ml-28 -mt-36"
            >
              <div className="bg-white p-3 pb-10 shadow-[0_25px_60px_-10px_rgba(0,0,0,0.9)] ring-1 ring-black/10">
                <img
                  src={p.src}
                  alt={`retreat memory ${i + 1}`}
                  loading="lazy"
                  className="block h-52 w-52 object-cover sm:h-60 sm:w-60"
                />
              </div>
            </motion.div>
          ))}
      </AnimatePresence>

      {/* Letter */}
      <div className="relative z-30 flex min-h-screen items-center justify-center px-4 py-12">
        <AnimatePresence mode="wait">
          {!opened ? (
            <motion.button
              key="closed"
              onClick={openLetter}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: [0, -8, 0] }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{
                opacity: { duration: 0.8 },
                y: { duration: 3, repeat: Infinity, ease: "easeInOut" },
              }}
              className="group relative cursor-pointer"
              aria-label="Open the letter"
            >
              {/* Envelope */}
              <div className="relative h-56 w-80 sm:h-72 sm:w-[28rem]">
                <div className="absolute inset-0 rounded-sm bg-gradient-to-br from-amber-50 to-amber-100 shadow-[0_30px_60px_-15px_rgba(212,175,100,0.4)]" />
                <div
                  className="absolute inset-x-0 top-0 origin-top transition-transform duration-500 group-hover:-translate-y-1"
                  style={{
                    clipPath: "polygon(0 0, 100% 0, 50% 60%)",
                    background:
                      "linear-gradient(160deg, #f5ecd7 0%, #e8d9b0 100%)",
                    height: "60%",
                  }}
                />
                <div className="absolute left-1/2 top-[55%] flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gradient-to-br from-red-900 to-red-700 font-serif text-sm italic text-amber-100 shadow-md">
                  ✝
                </div>
              </div>
              <p className="mt-8 text-center font-serif text-lg italic tracking-wide text-amber-100/80 group-hover:text-amber-100">
                click me ✦
              </p>
            </motion.button>
          ) : (
            <motion.article
              key="open"
              initial={{ opacity: 0, scale: 0.85, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="relative z-30 mx-auto w-full max-w-xl p-8 text-stone-800 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.9)] sm:p-12"
              style={{
                backgroundImage:
                  "linear-gradient(180deg, #faf3e0 0%, #f0e4c4 100%)",
              }}
            >
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="relative"
              >
                <p className="text-center font-serif text-xs uppercase tracking-[0.3em] text-stone-500">
                  A Verse For You
                </p>
                <blockquote className="mt-6 border-l-2 border-amber-700/50 pl-5 font-serif italic leading-relaxed text-stone-700">
                  “The Lord himself goes before you and will be with you; he will never leave you nor forsake you. Do not be
afraid; do not be discouraged.”
                  <footer className="mt-2 text-sm not-italic text-stone-500">
                    — DEUTERONOMY 31:8-9
                  </footer>
                </blockquote>

                <div className="my-8 flex items-center gap-3">
                  <span className="h-px flex-1 bg-stone-400/40" />
                  <span className="font-serif text-stone-500">✦</span>
                  <span className="h-px flex-1 bg-stone-400/40" />
                </div>

                <h1 className="font-serif text-3xl text-stone-800">
                  Dear Axl,
                </h1>
                <div className="mt-5 space-y-4 font-serif leading-relaxed text-stone-700">
                  <p>By the time you open and read this letter, I hope you are feeling a sense of peace and comfort. Sa tinood maulaw baya ko saimuha usahay, pero kadugayan wala naman HAHAHAHHA. Mo-English ko te ha para aesthetic, pero Axl, salamat for being one of my good friends. I wanted to take a moment to write this because there are things in my heart that I really want to make sure you know.</p>

                  <p>First of all, I want to tell you how incredibly thankful I am that I met you. Finding an unexpected friendship with you has been so lovely, and it’s honestly one of the best things that has happened to me. I’m so happy that I met an aesthetic friend like you—someone who just gets it. Please know this from the bottom of my heart: you are truly one of the people who are most important to me. Thank you for being such a genuinely good friend to me.</p>

                  <p>You have such a kind soul, and everyone sees it. I am always proud of you, and all of us are always so proud of the person you are.</p>

                  <p>I know you’ve been quietly struggling with some things lately. Wala ko kabalo kung unsa jud, pero naa rami always for you, okay? I want to remind you to please be easy on yourself. Don't be too hard on yourself, okay? You are doing the best you can. I know things are tough right now, labaw na naa ka sa stage na pressured na kaayo ka, but I have absolute faith in you, Xl. I know you can overcome this, and I know you are meant for so much more in life.</p>

                  <p>I hope this retreat is giving you exactly what your soul needs. I know you’ve learned and realized a lot during this time, Axl. My deepest hope is that after this retreat, you feel completely opened up, and that you carry a beautiful new realization with you. At the end of the day, just do what makes you happy and brings peace to your heart, Xl. Your peace and happiness are what matter the most, okay? Hehe.</p>

                  <p>And I am lifting you up in my prayers. I pray that God grants you a clear mind and a clear heart so that you can make the right decisions for your life. May God guide you every single step of the way, clear away your confusion, and give you peace. I know with all my heart that God will always love and support you, no matter what your decisions may be, because He knows the goodness in your heart and what's best for you na nakalaan jud.</p>

                  <p>So please, let go of the worry and trust where you are being led. You don't have to carry the weight of the world on your shoulders. You have a whole village of friends (us!) who love you, value you, and are rooting for you every single step of the way.</p>

                  <p>We’ve got your back always, Xl. Take it one day at a time, open your heart to the blessings, and know that you are so deeply loved.</p>

                  <p className="mt-6">With all my love and support,</p>

                  <p className="font-serif italic text-stone-600">Cha</p>
                </div>
                <p className="mt-8 text-right font-serif italic text-stone-600">
                  With you on the journey —
                </p>
              </motion.div>
            </motion.article>
          )}
        </AnimatePresence>
      </div>

      <audio ref={audioRef} src={MUSIC_URL} loop preload="none" />

      {opened && (
        <div className="fixed bottom-6 left-1/2 z-[60] flex -translate-x-1/2 items-center gap-3 rounded-full border border-amber-100/30 bg-black/70 px-3 py-2 backdrop-blur">
          <button
            onClick={togglePlay}
            aria-label={playing ? "Pause music" : "Play music"}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-100 text-black transition hover:scale-105"
          >
            {playing ? (
              <Pause className="h-4 w-4" fill="currentColor" />
            ) : (
              <Play className="h-4 w-4 translate-x-[1px]" fill="currentColor" />
            )}
          </button>
          <div className="pr-2 font-serif text-xs uppercase tracking-[0.25em] text-amber-100/80">
            {playing ? "now playing" : "play"}
          </div>
          <button
            onClick={() => setOpened(false)}
            className="ml-1 rounded-full border border-amber-100/20 px-3 py-1 font-serif text-[10px] uppercase tracking-[0.25em] text-amber-100/70 transition hover:text-amber-100"
          >
            close
          </button>
        </div>
      )}
    </main>
  );
}
