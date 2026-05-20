"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Confetti from "react-confetti";

const STORY_SLIDES = [
  {
    label: "Chapter I",
    headline: ["Every time", "I see you,"],
    body: "something in my chest forgets how to be quiet.",
  },
  {
    label: "Chapter II",
    headline: ["You are the", "reason I"],
    body: "smile at my phone like an absolute fool.",
  },
  {
    label: "Chapter III",
    headline: ["I have tried", "to stop—"],
    body: "I really have. But you make it impossible.",
  },
  {
    label: "Chapter IV",
    headline: ["So here I am,"],
    body: "heart in my hands, asking you something.",
  },
];

const NO_MESSAGES = [
  "No 🙈",
  "Really? 😭",
  "Think again",
  "Wrong button 💀",
  "Last chance",
  "Are you sure?",
  "*runs away*",
];

const GIFS = {
  intro: "/gifs/jimpam.gif",
  story: "/gifs/shikimori.gif",
  success: "/gifs/horimiya.gif",
};

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [started, setStarted] = useState(false);
  const [storyIdx, setStoryIdx] = useState(0);
  const [showProposal, setShowProposal] = useState(false);
  const [yesClicked, setYesClicked] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [noText, setNoText] = useState(NO_MESSAGES[0]);
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });
  const [noClickCount, setNoClickCount] = useState(0);
  const [windowSize, setWindowSize] = useState({
    width: 0,
    height: 0,
  });

  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    setMounted(true);

    setWindowSize({
      width: window.innerWidth,
      height: window.innerHeight,
    });

    const timer = setTimeout(() => {
      setLoading(false);
    }, 2400);

    return () => clearTimeout(timer);
  }, []);

  const startWebsite = async () => {
    setStarted(true);

    if (audioRef.current) {
      audioRef.current.volume = 0.4;

      try {
        await audioRef.current.play();
      } catch {}
    }
  };

  const handleStoryTap = () => {
    if (storyIdx < STORY_SLIDES.length - 1) {
      setStoryIdx((prev) => prev + 1);
    } else {
      setShowProposal(true);
    }
  };

  const moveNoButton = () => {
    const randomX = Math.floor(Math.random() * 160) - 80;
    const randomY = Math.floor(Math.random() * 100) - 50;

    setNoPosition({
      x: randomX,
      y: randomY,
    });

    const next = noClickCount + 1;

    setNoClickCount(next);

    setNoText(
      NO_MESSAGES[Math.min(next, NO_MESSAGES.length - 1)]
    );
  };

  const handleYes = () => {
    setYesClicked(true);

    if (navigator.vibrate) {
      navigator.vibrate([200, 100, 200]);
    }
  };

  if (!mounted) return null;

  return (
    <main
      className="relative min-h-screen overflow-hidden bg-[#050005] text-white"
      style={{
        background:
          "radial-gradient(circle at top, rgba(255,80,130,0.12), transparent 35%), #050005",
      }}
    >
      {/* MUSIC */}
      <audio
        ref={audioRef}
        src="/music/until-i-found-you.mp3"
        loop
      />

      {/* BACKGROUND */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-[-150px] top-[-150px] h-[400px] w-[400px] rounded-full bg-pink-600/20 blur-[100px]" />

        <div className="absolute bottom-[-150px] right-[-150px] h-[400px] w-[400px] rounded-full bg-rose-600/20 blur-[100px]" />

        <div className="absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-pink-500/10 blur-[80px]" />

        {/* STARS */}
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              width: Math.random() < 0.3 ? 2 : 1,
              height: Math.random() < 0.3 ? 2 : 1,
              opacity: 0.2 + Math.random() * 0.5,
            }}
          />
        ))}

        {/* FLOATING HEARTS */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-pink-400"
            initial={{
              x: Math.random() * 400,
              y: Math.random() * 800,
              opacity: 0,
            }}
            animate={{
              y: [null, -200],
              opacity: [0, 0.8, 0],
            }}
            transition={{
              duration: Math.random() * 5 + 5,
              repeat: Infinity,
              delay: Math.random() * 6,
            }}
            style={{
              fontSize: `${10 + Math.random() * 14}px`,
            }}
          >
            {
              ["♥", "❤", "💗", "✦"][
                Math.floor(Math.random() * 4)
              ]
            }
          </motion.div>
        ))}
      </div>

      {/* LOADING SCREEN */}
      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.04 }}
            transition={{ duration: 1 }}
            className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-[#050005]"
          >
            <motion.div
              animate={{
                scale: [1, 1.18, 1],
              }}
              transition={{
                duration: 1.4,
                repeat: Infinity,
              }}
              className="mb-6 text-7xl"
              style={{
                filter:
                  "drop-shadow(0 0 30px rgba(255,80,130,0.8))",
              }}
            >
              ❤
            </motion.div>

            <motion.p
              animate={{
                opacity: [0.3, 1, 0.3],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
              className="text-[11px] uppercase tracking-[5px] text-pink-400/70"
            >
              Preparing something special...
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* INTRO */}
      <AnimatePresence>
        {!loading && !started && (
          <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="relative z-10 flex min-h-screen flex-col items-center justify-center px-8 text-center"
          >
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.3,
                duration: 1,
              }}
              className="mb-5 text-[11px] uppercase tracking-[5px] text-pink-400/70"
            >
              for pari ♡
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.5,
                duration: 1.1,
              }}
              className="mb-5 text-[clamp(50px,13vw,68px)] font-light leading-[1.1]"
              style={{
                fontFamily: "Cormorant Garamond, serif",
                textShadow:
                  "0 0 60px rgba(255,100,150,0.3)",
              }}
            >
              I made
              <br />

              <span
                className="italic"
                style={{
                  background:
                    "linear-gradient(135deg,#ff9ec4,#ff6b9d,#c9184a)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                something
              </span>

              <br />
              for you 💖
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                delay: 0.9,
                duration: 1,
              }}
              className="mb-8 max-w-[260px] text-base leading-7 text-zinc-400"
            >
              Because telling you this normally
              felt way too boring.
            </motion.p>

            {/* GIF */}
            <motion.img
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                delay: 1.1,
                duration: 1,
              }}
              src={GIFS.intro}
              alt=""
              className="mb-12 w-40 rounded-3xl border border-white/10 shadow-2xl shadow-pink-500/20"
            />

            <motion.button
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
              whileTap={{ scale: 0.95 }}
              onClick={startWebsite}
              className="rounded-full px-12 py-4 text-[13px] font-medium uppercase tracking-[3px]"
              style={{
                background:
                  "linear-gradient(135deg,rgba(255,107,157,0.15),rgba(201,24,74,0.1))",
                border:
                  "1px solid rgba(255,107,157,0.45)",
                color:
                  "rgba(255,180,200,0.9)",
                backdropFilter: "blur(20px)",
                boxShadow:
                  "0 0 40px rgba(255,100,150,0.2)",
              }}
            >
              Begin ♥
            </motion.button>
          </motion.section>
        )}
      </AnimatePresence>

      {/* STORY */}
      <AnimatePresence>
        {started && !showProposal && !yesClicked && (
          <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleStoryTap}
            className="relative z-10 flex min-h-screen cursor-pointer flex-col items-center justify-center px-8 text-center"
          >
            {/* PROGRESS */}
            <div className="fixed left-1/2 top-7 z-50 flex -translate-x-1/2 gap-1.5">
              {STORY_SLIDES.map((_, i) => (
                <div
                  key={i}
                  className="h-1.5 rounded-full transition-all duration-500"
                  style={{
                    width: i === storyIdx ? 20 : 6,
                    background:
                      i <= storyIdx
                        ? "rgba(255,107,157,0.85)"
                        : "rgba(255,255,255,0.2)",
                  }}
                />
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={storyIdx}
                initial={{
                  opacity: 0,
                  y: 50,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                exit={{
                  opacity: 0,
                  y: -30,
                  scale: 0.97,
                }}
                transition={{
                  duration: 0.8,
                }}
                className="flex flex-col items-center text-center"
              >
                <motion.p
                  className="mb-8 text-[11px] uppercase text-pink-400/60"
                  style={{
                    letterSpacing: "0.4em",
                  }}
                >
                  {STORY_SLIDES[storyIdx].label}
                </motion.p>

                <motion.h2
                  className="mb-7 text-[clamp(44px,12vw,62px)] font-light leading-[1.15]"
                  style={{
                    fontFamily:
                      "Cormorant Garamond, serif",
                  }}
                >
                  {STORY_SLIDES[
                    storyIdx
                  ].headline.map((line, i) =>
                    i % 2 === 1 ? (
                      <span
                        key={i}
                        className="block italic"
                        style={{
                          background:
                            "linear-gradient(135deg,#ffb3c8,#ff6b9d,#e5004e)",
                          WebkitBackgroundClip:
                            "text",
                          WebkitTextFillColor:
                            "transparent",
                        }}
                      >
                        {line}
                      </span>
                    ) : (
                      <span
                        key={i}
                        className="block"
                      >
                        {line}
                      </span>
                    )
                  )}
                </motion.h2>

                <motion.p
                  className="max-w-[280px] text-[clamp(17px,5vw,21px)] italic leading-relaxed"
                  style={{
                    fontFamily:
                      "Cormorant Garamond, serif",
                    color:
                      "rgba(255,200,215,0.7)",
                  }}
                >
                  "
                  {STORY_SLIDES[storyIdx].body}
                  "
                </motion.p>

                {/* GIF */}
                <motion.img
                  initial={{
                    opacity: 0,
                    y: 20,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{ delay: 0.8 }}
                  src={GIFS.story}
                  alt=""
                  className="mt-10 w-44 rounded-3xl border border-white/10 shadow-2xl shadow-pink-500/20"
                />
              </motion.div>
            </AnimatePresence>

            <motion.div className="absolute bottom-12 flex flex-col items-center gap-2">
              <div
                className="h-8 w-px"
                style={{
                  background:
                    "linear-gradient(to bottom,rgba(255,107,157,0.6),transparent)",
                }}
              />

              <p className="text-[10px] uppercase tracking-[3px] text-pink-400/40">
                tap to continue
              </p>
            </motion.div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* PROPOSAL */}
      <AnimatePresence>
        {showProposal && !yesClicked && (
          <motion.section className="relative z-10 flex min-h-screen flex-col items-center justify-center px-7 text-center">
            <motion.p className="mb-4 text-[11px] uppercase tracking-[5px] text-pink-400/60">
              17 May 2026
            </motion.p>

            <motion.div className="mb-5 text-6xl">
              💗
            </motion.div>

            <motion.h1
              className="mb-5 text-[clamp(38px,10vw,54px)] font-light leading-[1.2]"
              style={{
                fontFamily:
                  "Cormorant Garamond, serif",
              }}
            >
              The day I started
              <br />

              <span
                className="italic"
                style={{
                  background:
                    "linear-gradient(135deg,#ffb3c8,#ff6b9d,#c9184a)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor:
                    "transparent",
                }}
              >
                liking you :)
              </span>
            </motion.h1>

            <motion.p className="mb-5 max-w-[280px] text-base leading-7 text-zinc-400">
              It hasn&apos;t been long...
              but somehow,
              you became important to me very quickly.
            </motion.p>

            <motion.p
              className="mb-10 text-lg text-pink-300/80"
              style={{
                fontFamily:
                  "Cormorant Garamond, serif",
              }}
            >
              And honestly... I want you to be mine 💖
            </motion.p>

            <motion.h2
              className="mb-12 text-[clamp(28px,8vw,40px)] font-light leading-tight"
              style={{
                fontFamily:
                  "Cormorant Garamond, serif",
              }}
            >
              Would you like to be
              <br />

              <span
                className="italic"
                style={{
                  background:
                    "linear-gradient(135deg,#ffb3c8,#ff6b9d,#c9184a)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor:
                    "transparent",
                }}
              >
                my girlfriend?
              </span>
            </motion.h2>

            <div className="relative flex items-center justify-center gap-5">
              {/* YES */}
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={handleYes}
                className="rounded-full px-10 py-4 text-base font-semibold text-white"
                style={{
                  background:
                    "linear-gradient(135deg,#ff6b9d,#c9184a)",
                  boxShadow:
                    "0 0 40px rgba(255,107,157,0.5)",
                }}
              >
                YES 💖
              </motion.button>

              {/* NO */}
              <motion.button
                animate={{
                  x: noPosition.x,
                  y: noPosition.y,
                }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                  damping: 20,
                }}
                onHoverStart={moveNoButton}
                onTouchStart={moveNoButton}
                onClick={moveNoButton}
                className="rounded-full px-7 py-4 text-sm"
                style={{
                  background:
                    "rgba(255,255,255,0.05)",
                  border:
                    "1px solid rgba(255,255,255,0.15)",
                  color:
                    "rgba(255,255,255,0.45)",
                  backdropFilter: "blur(10px)",
                }}
              >
                {noText}
              </motion.button>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

     {/* SUCCESS */}
<AnimatePresence>
  {yesClicked && (
    <>
      <Confetti
        width={windowSize.width}
        height={windowSize.height}
        numberOfPieces={120}
        recycle={false}
        colors={[
          "#ff8fab",
          "#ffb3c8",
          "#ffffff",
          "#ffc2d1",
        ]}
      />

      <motion.section className="relative z-10 flex min-h-screen flex-col items-center justify-center overflow-hidden px-7 text-center">

        {/* BREATHING GLOW */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.15, 0.25, 0.15],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
          }}
          className="absolute h-[320px] w-[320px] rounded-full bg-pink-500 blur-[120px]"
        />

        {/* HEART */}
        <motion.div
          animate={{
            y: [0, -8, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
          className="relative mb-5 text-6xl"
        >
          💖
        </motion.div>

        {/* TITLE */}
        <motion.h1
          initial={{
            opacity: 0,
            y: 30,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 1,
          }}
          className="relative mb-4 text-[clamp(42px,11vw,58px)] font-light leading-[1.2]"
          style={{
            fontFamily:
              "Cormorant Garamond, serif",
          }}
        >
          YOU JUST
          <br />

          <span
            className="italic"
            style={{
              background:
                "linear-gradient(135deg,#ffccd5,#ff6b9d,#c9184a)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor:
                "transparent",
            }}
          >
            made my day
          </span>

          <br />
          💖
        </motion.h1>

        {/* GIF */}
        <motion.img
          initial={{
            opacity: 0,
            scale: 0.92,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          transition={{
            delay: 0.6,
          }}
          src={GIFS.success}
          alt=""
          className="relative mb-6 mt-1 w-48 rounded-3xl border border-white/10 shadow-2xl shadow-pink-500/30"
        />

        {/* TEXT */}
        <motion.p
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            delay: 1,
          }}
          className="relative mb-2 text-zinc-400"
        >
          Now officially...
        </motion.p>

        <motion.p
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 1.2,
          }}
          className="relative mb-8 text-2xl font-light leading-[1.4]"
          style={{
            fontFamily:
              "Cormorant Garamond, serif",
          }}
        >
          you're stuck with me 😭💖
        </motion.p>

        <motion.p
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            delay: 1.4,
          }}
          className="relative mb-10 text-[10px] uppercase tracking-[4px] text-zinc-500"
        >
          okay now go text your boyfriend
        </motion.p>

        {/* BUTTON */}
        <motion.button
          whileTap={{
            scale: 0.95,
          }}
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 1.6,
          }}
          onClick={() =>
            window.open(
              "https://www.instagram.com/bettercallvrd/",
              "_blank"
            )
          }
          className="relative rounded-full px-10 py-4 text-base font-semibold text-white"
          style={{
            background:
              "linear-gradient(135deg,#ff6b9d,#c9184a)",
            boxShadow:
              "0 0 40px rgba(255,107,157,0.4)",
          }}
        >
          Take me to Instagram →
        </motion.button>
      </motion.section>
    </>
  )}
</AnimatePresence>
    </main>
  );
}