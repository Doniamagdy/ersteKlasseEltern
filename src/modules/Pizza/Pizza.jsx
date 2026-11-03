
import { useEffect, useRef, useState } from "react";

import PizzaImage from "../../assets/pizza_sauce.png";
import ZwiebelImage from "../../assets/red-onions-and-yellow-onions-illustration-element-free-png.webp";
import TomatoImage from "../../assets/10116-removebg-preview.png";
import Mushroom from "../../assets/pngtree-sliced-mushroom-vector-illustration-isolated-on-white-background-for-food-design-png-image_18191130.webp";
import Cheese from "../../assets/cheese-graphic-clipart-design-free-png.webp";
import Paprika from "../../assets/Screenshot_2026-11-03_213538-removebg-preview.png";
import Olive from "../../assets/black-olives.png";

/* =========================
   PIZZA SETTINGS
========================= */

const PIZZA_IMAGE = PizzaImage;

const FIT = {
  width: "188.2%",
  left: "-36.9%",
  top: "-1.7%",
};

const SPOT = 0.13;

/* =========================
   INGREDIENTS
========================= */

const ZUTATEN = [
  {
    id: "kaese",
    de: "Käse",
    satz: "Der Käse ist gelb.",
    farbe: "#F6C945",
    emoji: "🧀",
    image: Cheese,
    slice: "",
    side: "left",
    spots: [[30, 30], [68, 28], [50, 50], [28, 68], [70, 70]],
  },
  {
    id: "tomate",
    de: "Tomate",
    satz: "Die Tomate ist rot.",
    farbe: "#E63B2E",
    emoji: "🍅",
    image: TomatoImage,
    slice: "",
    side: "left",
    spots: [[40, 22], [75, 48], [55, 74], [22, 50]],
  },
  {
    id: "paprika",
    de: "Paprika",
    satz: "Die Paprika ist grün.",
    farbe: "#4CAF50",
    emoji: "🫑",
    image: Paprika,
    slice: "",
    side: "left",
    spots: [[58, 30], [32, 48], [66, 60], [44, 78]],
  },
  {
    id: "zwiebel",
    de: "Zwiebel",
    satz: "Die Zwiebel ist lila.",
    farbe: "#E9E3F0",
    emoji: "🧅",
    image: ZwiebelImage,
    slice: "",
    side: "right",
    spots: [[48, 36], [78, 38], [36, 62], [60, 78]],
  },
  {
    id: "pilze",
    de: "Pilze",
    satz: "Die Pilze sind weiß.",
    farbe: "#A9795A",
    emoji: "🍄",
    image: Mushroom,
    slice: "",
    side: "right",
    spots: [[24, 36], [52, 62], [76, 58], [42, 80]],
  },
  {
    id: "olive",
    de: "Olive",
    satz: "Die Olive ist schwarz.",
    farbe: "#2B2B2B",
    emoji: "🫒",
    image: Olive,
    slice: "",
    side: "right",
    spots: [[60, 22], [20, 58], [80, 52], [54, 80]],
  },
];

const LEFT = ZUTATEN.filter((z) => z.side === "left");
const RIGHT = ZUTATEN.filter((z) => z.side === "right");

/* =========================
   GERMAN SPEECH
========================= */

const speak = (text) => {
  if (
    typeof window === "undefined" ||
    !("speechSynthesis" in window)
  ) return;

  window.speechSynthesis.cancel();

  const u = new SpeechSynthesisUtterance(text);
  u.lang = "de-DE";
  u.rate = 0.85;

  window.speechSynthesis.speak(u);
};

/* =========================
   RESTAURANT WALL
========================= */

function Wall() {
  const colors = [
    "#ffe066",
    "#ff8c69",
    "#a8e6a3",
    "#ffd166",
  ];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 h-[250px] overflow-hidden sm:h-[290px]"
      style={{
        background: `
          linear-gradient(
            135deg,
            #a63e2d,
            #c65b3d 50%,
            #963b2c
          )
        `,
      }}
    >
      {/* Wall texture */}

      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(#fff 1.5px, transparent 1.5px)",
          backgroundSize: "35px 35px",
        }}
      />

      {/* Decorative lights */}

      <div className="absolute inset-x-0 top-0 flex justify-around">
        {Array.from({ length: 13 }).map((_, i) => (
          <span
            key={i}
            className="mt-5 h-4 w-4 rounded-full shadow-lg sm:h-5 sm:w-5"
            style={{
              backgroundColor: colors[i % colors.length],
              boxShadow: `0 0 18px ${colors[i % colors.length]}`,
            }}
          />
        ))}
      </div>

      {/* Restaurant sign */}

      <div className="absolute left-1/2 top-16 -translate-x-1/2 rounded-2xl border-4 border-[#e8b66d] bg-[#27483b] px-5 py-2 text-center text-white shadow-xl sm:top-20 sm:px-10">
        <span className="text-sm font-bold tracking-widest sm:text-xl">
          🍕 PIZZERIA 🍕
        </span>
      </div>

      {/* Left decoration */}

      <div className="absolute bottom-5 left-[4%] hidden gap-5 text-4xl md:flex">
        🍅 🧀 🌿
      </div>

      {/* Right decoration */}

      <div className="absolute bottom-5 right-[4%] hidden gap-5 text-4xl md:flex">
        🫒 🍄 🫑
      </div>
    </div>
  );
}

/* =========================
   WOODEN COUNTER
========================= */

function Counter() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-[250px] h-5 sm:top-[290px] sm:h-6"
      style={{
        background:
          "linear-gradient(to bottom, #f4c27c, #c68b4e 45%, #80502d)",
        boxShadow: "0 7px 15px rgba(70,35,15,.25)",
      }}
    />
  );
}

/* =========================
   INGREDIENT IMAGE
========================= */

function Piece({ src, emoji, color, className = "" }) {
  if (src) {
    return (
      <img
        src={src}
        alt=""
        draggable={false}
        className={`h-full w-full object-contain ${className}`}
      />
    );
  }

  return (
    <span
      className={`flex h-full w-full items-center justify-center ${className}`}
      style={{ color }}
    >
      {emoji}
    </span>
  );
}

/* =========================
   FLYING INGREDIENT
========================= */

function Flyer({ flight, onDone }) {
  const [go, setGo] = useState(false);

  const { from, to, size, item } = flight;

  useEffect(() => {
    const r = requestAnimationFrame(() =>
      requestAnimationFrame(() => setGo(true))
    );

    return () => cancelAnimationFrame(r);
  }, []);

  const p = go ? to : from;

  return (
    <div
      onTransitionEnd={(e) => {
        if (e.propertyName === "transform") onDone();
      }}
      className="pointer-events-none fixed left-0 top-0 z-50 transition-transform duration-700 ease-in-out"
      style={{
        width: size,
        height: size,
        transform: `
          translate(
            ${p.x - size / 2}px,
            ${p.y - size / 2}px
          )
          scale(${go ? 1 : from.s / size})
        `,
      }}
    >
      <Piece
        src={item.slice || item.image}
        emoji={item.emoji}
        color={item.farbe}
        className="drop-shadow-lg"
      />
    </div>
  );
}

/* =========================
   INGREDIENT CARD
========================= */

function ZutatCard({ z, on, onClick, setRef }) {
  return (
    <li>
      <button
        type="button"
        onClick={() => onClick(z)}
        aria-pressed={on}
        className={`
          relative flex w-full min-h-[105px]
          flex-col items-center justify-center
          gap-1.5 rounded-2xl border-[3px]
          px-1 py-2 text-center shadow-md
          transition
          focus-visible:outline focus-visible:outline-4
          focus-visible:outline-offset-2
          focus-visible:outline-red-700
          sm:min-h-[135px] sm:gap-2 sm:py-3
          ${
            on
              ? "border-red-600 bg-red-50"
              : "border-amber-900/30 bg-[#fffaf0] hover:border-red-400 active:scale-95"
          }
        `}
      >
        {on && (
          <span
            aria-hidden="true"
            className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-red-600 text-sm font-bold text-white shadow"
          >
            ✓
          </span>
        )}

        {/* Same image dimensions, no cropping */}

        <span
          ref={setRef}
          className="flex h-14 w-14 shrink-0 items-center justify-center sm:h-20 sm:w-20"
        >
          {z.image ? (
            <img
              src={z.image}
              alt=""
              draggable={false}
              className="h-full w-full object-contain"
            />
          ) : (
            <span className="text-3xl">{z.emoji}</span>
          )}
        </span>

        <span className="text-sm font-bold text-stone-800 sm:text-lg">
          {z.de}
        </span>
      </button>
    </li>
  );
}

/* =========================
   GERMAN SENTENCES
========================= */

function PizzaSentences() {
  const sentences = [
    {
      text: "Ich mag Pizza.",
      emoji: "❤️",
      color: "#ffe0e0",
    },
    {
      text: "Die Pizza ist lecker.",
      emoji: "😋",
      color: "#fff0bd",
    },
    {
      text: "Wir backen eine Pizza!",
      emoji: "👩‍🍳",
      color: "#dff3d7",
    },
  ];

  return (
    <section className="mx-auto mt-8 max-w-4xl rounded-[28px] border-4 border-[#e8b66d] bg-[#fffaf0] p-4 shadow-xl sm:mt-10 sm:p-6">

      <h2 className="mb-5 text-center text-2xl font-bold text-[#8e3828] sm:text-3xl">
        ❤️ Wir lieben Pizza! 🍕
      </h2>

      <div className="grid gap-3 sm:grid-cols-3">
        {sentences.map((sentence) => (
          <div
            key={sentence.text}
            className="flex min-h-24 items-center justify-between gap-2 rounded-2xl border-2 border-white p-3 shadow-sm"
            style={{ backgroundColor: sentence.color }}
          >
            <div className="flex flex-col gap-2">
              <span className="text-2xl">
                {sentence.emoji}
              </span>

              <p className="text-base font-bold text-stone-800 sm:text-lg">
                {sentence.text}
              </p>
            </div>

            <button
              type="button"
              onClick={() => speak(sentence.text)}
              aria-label={`Höre ${sentence.text}`}
              className="shrink-0 rounded-full bg-white p-3 text-xl shadow transition hover:scale-110"
            >
              🔊
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================
   MAIN PIZZA GAME
========================= */

export default function Pizza() {
  const [placed, setPlaced] = useState([]);
  const [satzId, setSatzId] = useState(null);
  const [flight, setFlight] = useState(null);

  const pizzaRef = useRef(null);
  const itemRefs = useRef({});

  const reduceMotion =
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  /* =========================
     CLICK INGREDIENT
  ========================= */

  const klick = (item) => {
    if (flight) return;

    setSatzId(item.id);

    // Remove ingredient if clicked again

    if (placed.includes(item.id)) {
      setPlaced((p) => p.filter((x) => x !== item.id));
      return;
    }

    speak(item.satz);

    if (reduceMotion) {
      setPlaced((p) => [...p, item.id]);
      return;
    }

    const ingredientElement = itemRefs.current[item.id];

    if (!ingredientElement || !pizzaRef.current) return;

    const f = ingredientElement.getBoundingClientRect();
    const pz = pizzaRef.current.getBoundingClientRect();

    const [sx, sy] = item.spots[0];

    setFlight({
      item,
      size: pz.width * SPOT,

      from: {
        x: f.left + f.width / 2,
        y: f.top + f.height / 2,
        s: f.width,
      },

      to: {
        x: pz.left + (pz.width * sx) / 100,
        y: pz.top + (pz.height * sy) / 100,
      },
    });
  };

  /* =========================
     INGREDIENT LANDED
  ========================= */

  const landed = () => {
    if (!flight) return;

    setPlaced((p) =>
      p.includes(flight.item.id)
        ? p
        : [...p, flight.item.id]
    );

    setFlight(null);
  };

  /* =========================
     RESET GAME
  ========================= */

  const resetGame = () => {
    setPlaced([]);
    setSatzId(null);
    setFlight(null);

    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  };

  const aktuell = ZUTATEN.find((z) => z.id === satzId);

  /* =========================
     INGREDIENT LIST
  ========================= */

  const renderList = (list) => (
    <ul className="grid grid-cols-3 gap-2 sm:gap-4 lg:grid-cols-1">
      {list.map((z) => (
        <ZutatCard
          key={z.id}
          z={z}
          on={placed.includes(z.id)}
          onClick={klick}
          setRef={(el) => {
            itemRefs.current[z.id] = el;
          }}
        />
      ))}
    </ul>
  );

  /* =========================
     PAGE
  ========================= */

  return (
    <main
      className="relative min-h-screen overflow-x-hidden px-3 pb-12 pt-4 sm:px-8"
      style={{
        fontFamily: "'Fredoka', 'Baloo 2', system-ui, sans-serif",

        background: `
          radial-gradient(circle at 10% 15%, #ffe0a8 0%, transparent 25%),
          radial-gradient(circle at 90% 25%, #ffd6c9 0%, transparent 25%),
          radial-gradient(circle at 50% 90%, #d8edc5 0%, transparent 30%),
          linear-gradient(135deg, #fff8e9, #ffe9d5, #fff4df)
        `,
      }}
    >
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Fredoka:wght@400;600;700&display=swap');

          @keyframes pop {
            0% {
              transform: translate(-50%, -50%) scale(0);
            }

            100% {
              transform: translate(-50%, -50%) scale(1);
            }
          }

          @media (prefers-reduced-motion: reduce) {
            * {
              animation: none !important;
            }
          }
        `}
      </style>

      {/* RESTAURANT BACKGROUND */}

      <Wall />
      <Counter />

      <div className="relative z-10 mx-auto max-w-6xl">

        {/* TITLE BOARD */}

        <header className="relative mx-auto mt-[70px] mb-[125px] w-fit max-w-full sm:mt-[80px] sm:mb-[135px]">

          <span
            aria-hidden="true"
            className="absolute -top-5 left-6 h-6 w-1 bg-amber-950/70"
          />

          <span
            aria-hidden="true"
            className="absolute -top-5 right-6 h-6 w-1 bg-amber-950/70"
          />

          <h1
            className="rounded-xl border-[6px] border-[#8a5a32] bg-[#23382f] px-5 py-2 text-center text-2xl font-bold text-[#fdf6e3] shadow-xl sm:px-10 sm:py-4 sm:text-5xl"
            style={{
              textShadow: "0 0 6px rgba(255,255,255,.25)",
            }}
          >
            Wir backen eine Pizza 🍕
          </h1>
        </header>

        {/* =========================
            PREPARATION TABLE
        ========================= */}

        <section
          className="relative rounded-[30px] border-[6px] border-[#bd8955] p-3 shadow-2xl sm:rounded-[40px] sm:border-[9px] sm:p-6"
          style={{
            background: `
              linear-gradient(
                135deg,
                #f8dfb9,
                #f0c994,
                #f8e0bd
              )
            `,
            boxShadow:
              "0 15px 35px rgba(92,52,24,.22), inset 0 0 0 3px rgba(255,255,255,.35)",
          }}
        >
          {/* Table decoration */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3 rounded-[24px] border-2 border-[#c28a54]/30 sm:inset-5 sm:rounded-[30px]"
          />

          {/* Section heading */}

          <div className="relative mb-5 flex items-center justify-center gap-2 sm:mb-7">
            <span className="text-2xl">👩‍🍳</span>

            <h2 className="text-center text-lg font-bold text-[#754329] sm:text-2xl">
              Wähle deine Zutaten!
            </h2>

            <span className="text-2xl">🍅</span>
          </div>

          {/* PIZZA AND INGREDIENTS */}

          <div className="relative grid items-center gap-6 lg:grid-cols-[170px_minmax(0,1fr)_170px] lg:gap-7">

            {/* LEFT INGREDIENTS */}

            <aside
              className="order-2 lg:order-1"
              aria-label="Zutaten links"
            >
              {renderList(LEFT)}
            </aside>

            {/* CENTER PIZZA */}

            <section className="order-1 lg:order-2">

              <div
                ref={pizzaRef}
                className="relative mx-auto aspect-square w-[85%] max-w-[560px]"
              >
                {/* Pizza base */}

                <img
                  src={PIZZA_IMAGE}
                  alt="Pizza"
                  draggable={false}
                  className="pointer-events-none absolute select-none"
                  style={{
                    width: FIT.width,
                    left: FIT.left,
                    top: FIT.top,
                    maxWidth: "none",
                    filter: "drop-shadow(0 14px 12px rgba(0,0,0,.30))",
                  }}
                />

                {/* Placed ingredients */}

                {ZUTATEN.filter((z) =>
                  placed.includes(z.id)
                ).map((z) =>
                  z.spots.map(([x, y], i) => (
                    <div
                      key={`s-${z.id}-${i}`}
                      className="absolute"
                      style={{
                        left: `${x}%`,
                        top: `${y}%`,
                        width: `${SPOT * 100}%`,
                        height: `${SPOT * 100}%`,
                        transform: "translate(-50%,-50%)",
                        animation:
                          i === 0
                            ? "none"
                            : `pop .4s ${i * 0.08}s both`,
                      }}
                    >
                      <Piece
                        src={z.slice || z.image}
                        emoji={z.emoji}
                        color={z.farbe}
                      />
                    </div>
                  ))
                )}
              </div>

              {/* ORDER PAPER */}

              <div className="mx-auto mt-3 flex min-h-[3.5rem] max-w-[560px] items-center justify-center gap-3 rounded-2xl border-2 border-[#e8b66d] bg-[#fffaf0] px-3 py-3 shadow-lg sm:mt-5 sm:px-4">

                <p
                  aria-live="polite"
                  className="text-center text-lg font-bold text-stone-800 sm:text-2xl"
                >
                  {aktuell &&
                  (placed.includes(aktuell.id) || flight)
                    ? aktuell.satz
                    : "Tippe auf eine Zutat."}
                </p>

                {aktuell && (
                  <button
                    type="button"
                    onClick={() => speak(aktuell.satz)}
                    aria-label="Nochmal anhören"
                    className="shrink-0 rounded-full bg-red-700 px-3 py-2 text-xl text-white shadow hover:bg-red-800"
                  >
                    🔊
                  </button>
                )}
              </div>

              {/* RESET BUTTON */}

              <div className="mt-4 text-center">
                <button
                  type="button"
                  onClick={resetGame}
                  className="rounded-full bg-red-700 px-6 py-2 text-lg font-bold text-white shadow-md transition hover:bg-red-800 active:scale-95 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-red-700"
                >
                  🔄 Neu anfangen
                </button>
              </div>
            </section>

            {/* RIGHT INGREDIENTS */}

            <aside
              className="order-3"
              aria-label="Zutaten rechts"
            >
              {renderList(RIGHT)}
            </aside>
          </div>
        </section>

        {/* =========================
            GERMAN SENTENCES
        ========================= */}

        <PizzaSentences />

        {/* FOOTER DECORATION */}

        <div className="mt-8 flex items-center justify-center gap-3 text-3xl">
          🍕 ❤️ 🍕
        </div>

      </div>

      {/* FLYING INGREDIENT */}

      {flight && (
        <Flyer
          flight={flight}
          onDone={landed}
        />
      )}
    </main>
  );
}
