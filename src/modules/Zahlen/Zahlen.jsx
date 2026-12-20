
import React from "react";

const numbers = [
  { number: 1, word: "eins", color: "#f94144" },
  { number: 2, word: "zwei", color: "#f3722c" },
  { number: 3, word: "drei", color: "#f8961e" },
  { number: 4, word: "vier", color: "#43aa8b" },
  { number: 5, word: "fünf", color: "#5777e5" },
  { number: 6, word: "sechs", color: "#9b59b6" },
  { number: 7, word: "sieben", color: "#f94144" },
  { number: 8, word: "acht", color: "#43aa8b" },
  { number: 9, word: "neun", color: "#f8961e" },
  { number: 10, word: "zehn", color: "#5777e5" },
];

const speakGerman = (text) => {
  if (!("speechSynthesis" in window)) return;

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "de-DE";
  utterance.rate = 0.8;
  utterance.pitch = 1.1;

  window.speechSynthesis.speak(utterance);
};

function NumberCard({ item }) {
  return (
    <div className="flex min-h-[205px] overflow-hidden rounded-[22px] bg-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      
      {/* Number Illustration */}
      <div className="relative flex w-[36%] shrink-0 flex-col items-center justify-center bg-[#f5f5f5] p-3">
        
        <span className="absolute left-3 top-3 rounded-full bg-white px-2 py-1 text-[10px] font-bold text-[#16846b] shadow-sm">
          DE
        </span>

        <span
          className="text-[85px] font-extrabold leading-none"
          style={{ color: item.color }}
        >
          {item.number}
        </span>

        <div className="mt-3 grid w-full grid-cols-5 justify-items-center gap-1">
          {Array.from({ length: item.number }).map((_, index) => (
            <span
              key={index}
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: item.color }}
            />
          ))}
        </div>
      </div>

      {/* Number Information */}
      <div className="flex flex-1 flex-col justify-center p-4">
        
        <p className="mb-3 text-[12px] font-bold tracking-wider text-[#f58220]">
          DEUTSCH FÜR KINDER
        </p>

        <h2 className="mb-4 text-[23px] font-bold text-[#222]">
          <span style={{ color: item.color }}>
            {item.number}
          </span>{" "}
          {item.word}
        </h2>

       

        <button
          onClick={() =>
            speakGerman(`${item.word}. Die Zahl ist ${item.word}.`)
          }
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#ff9000] px-3 py-3 text-sm font-bold text-white transition hover:bg-[#ed7900] active:scale-95"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="21"
            height="21"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
            <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
            <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
          </svg>
          Hör zu!
        </button>
      </div>
    </div>
  );
}

export default function Zahlen() {
  return (
    <div className="min-h-screen bg-white px-5 py-8">
      <div className="mx-auto max-w-[1250px]">
        
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {numbers.map((item) => (
            <NumberCard key={item.number} item={item} />
          ))}
        </div>

      </div>
    </div>
  );
}
