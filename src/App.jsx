import { useEffect, useRef, useState } from "react";

/* ===== STORY CONTENT ===== */
const STORY = [
  { text: "Love doesn’t always arrive loudly. Sometimes it settles in quietly — and stays." },
  { text: "In the middle of everything else, you became my constant." },
  { text: "This isn’t about today. It’s about us — always." }
];

const FINAL_MESSAGE = `
This space exists because of you.

Not because of time,
or moments,
or memories.

But because choosing you
has always felt easy,
natural,
and right.

Loving you isn’t something I try to do.
It’s something that simply happens —
every day.

Today, tomorrow,
and in all the ordinary days between,
it’s always you.

This isn’t a promise for show.
It’s a promise I live by.
`;

export default function App() {
  const [started, setStarted] = useState(false);
  const [page, setPage] = useState("story");
  const [index, setIndex] = useState(0);
  const [countdown, setCountdown] = useState(null);
  const [reveal, setReveal] = useState(false);
  const [typed, setTyped] = useState("");

  const audioRef = useRef(null);
  const startX = useRef(0);

  useEffect(() => {
    document.title = "Only For You ❤️";
    return () => audioRef.current?.pause();
  }, []);

  const start = () => {
    setStarted(true);
    audioRef.current.volume = 0.35;
    audioRef.current.play();
  };

  const handleStart = (x) => (startX.current = x);
  const handleEnd = (x) => {
    const diff = x - startX.current;
    if (diff < -80 && index < STORY.length - 1) setIndex(i => i + 1);
    if (diff > 80 && index > 0) setIndex(i => i - 1);
  };

  const beginSurprise = () => {
    setPage("surprise");
    setCountdown(3);
    let c = 3;
    const timer = setInterval(() => {
      c--;
      if (c === 0) {
        clearInterval(timer);
        setCountdown(null);
        setReveal(true);
        setTimeout(typeText, 300);
      } else setCountdown(c);
    }, 900);
  };

  const typeText = () => {
    let i = 0;
    const interval = setInterval(() => {
      setTyped(FINAL_MESSAGE.slice(0, i));
      i++;
      if (i > FINAL_MESSAGE.length) clearInterval(interval);
    }, 35);
  };

  return (
    <div
      style={styles.page}
      onMouseDown={(e) => handleStart(e.clientX)}
      onMouseUp={(e) => handleEnd(e.clientX)}
      onTouchStart={(e) => handleStart(e.touches[0].clientX)}
      onTouchEnd={(e) => handleEnd(e.changedTouches[0].clientX)}
    >
      {/* BACKGROUND IMAGE */}
      <div style={styles.bgImage} />
      <div style={styles.bgOverlay} />

      {/* MUSIC */}
      <audio ref={audioRef} loop>
        <source src="/i-wanna-be-yours.mp3" type="audio/mpeg" />
      </audio>

      {/* FLOATING HEARTS */}
      {Array.from({ length: 22 }).map((_, i) => (
        <span
          key={i}
          style={{
            ...styles.bgHeart,
            left: `${Math.random() * 100}%`,
            animationDelay: `${i * 0.6}s`
          }}
        >
          ❤️
        </span>
      ))}

      {/* GUIDE */}
      {started && page === "story" && (
        <div style={styles.guide}>⬅ Swipe slowly<br />💖 Tap anywhere</div>
      )}
      {page === "surprise" && countdown && (
        <div style={styles.guide}>⏳ Wait…<br />don’t touch</div>
      )}

      {/* ANIMATIONS */}
      <style>
        {`
        @keyframes float {
          from { transform: translateY(110vh) scale(.8); opacity:.3; }
          to { transform: translateY(-10vh) scale(1.4); opacity:1; }
        }
        @keyframes pulse {
          0% { transform: scale(1); opacity:.8; }
          50% { transform: scale(1.15); opacity:1; }
          100% { transform: scale(1); opacity:.8; }
        }
        @keyframes imageReveal {
          from { opacity: 0; transform: scale(1.08); filter: blur(6px); }
          to { opacity: 1; transform: scale(1); filter: blur(0); }
        }
        `}
      </style>

      {/* CONTENT CARD */}
      <div style={styles.card}>
        {page === "story" && (
          <>
            <h1 style={styles.title}>Hey ❤️</h1>

            {!started ? (
              <>
                <p style={styles.text}>
                  Take this slowly.<br />Follow the hints.
                </p>
                <div style={styles.btn} onClick={start}>Start</div>
              </>
            ) : (
              <>
                <p style={styles.story}>{STORY[index].text}</p>
                {index === STORY.length - 1 && (
                  <div style={styles.btn} onClick={beginSurprise}>
                    🎁 Continue
                  </div>
                )}
              </>
            )}
          </>
        )}

        {page === "surprise" && (
          <>
            {countdown && <div style={styles.countdown}>❤️ {countdown}</div>}
            {reveal && (
              <>
                <div style={styles.imageBox}>
                  <img src="/love.jpeg" alt="love" style={styles.image} />
                </div>
                <pre style={styles.message}>{typed}</pre>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}

/* ===== STYLES ===== */
const gradientText = {
  background: "linear-gradient(90deg,#ff2d55,#ff8fab,#7f7cff)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent"
};

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    overflow: "hidden",
    fontFamily: "'Poppins','Segoe UI',sans-serif"
  },
  bgImage: {
    position: "fixed",
    inset: 0,
    backgroundImage: "url(/bg.jpg)",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    zIndex: 0
  },
  bgOverlay: {
    position: "fixed",
    inset: 0,
    background:
      "linear-gradient(180deg, rgba(255,214,224,.55), rgba(199,125,255,.45))",
    zIndex: 1
  },
  card: {
    width: "100%",
    maxWidth: "460px",
    background: "rgba(255,255,255,0.94)",
    borderRadius: "30px",
    padding: "30px 24px",
    textAlign: "center",
    position: "relative",
    zIndex: 5
  },
  title: { ...gradientText, fontSize: "32px", fontWeight: "700" },
  text: { ...gradientText, fontSize: "15px", lineHeight: 1.7 },
  story: { ...gradientText, fontSize: "18px", lineHeight: 1.8, marginBottom: "20px" },
  message: { ...gradientText, marginTop: "20px", fontSize: "15px", lineHeight: 1.8, whiteSpace: "pre-wrap" },
  btn: {
    marginTop: "20px",
    padding: "14px",
    borderRadius: "20px",
    background: "linear-gradient(135deg,#ff2d55,#ff8fab)",
    color: "#fff",
    fontWeight: "600"
  },
  guide: {
    position: "fixed",
    top: "12%",
    left: "50%",
    transform: "translateX(-50%)",
    background: "rgba(0,0,0,.7)",
    color: "#fff",
    padding: "12px 18px",
    borderRadius: "20px",
    fontSize: "13px",
    textAlign: "center",
    animation: "pulse 1.5s infinite",
    zIndex: 6
  },
  countdown: { ...gradientText, fontSize: "46px" },
  imageBox: {
    marginTop: "20px",
    borderRadius: "24px",
    overflow: "hidden",
    boxShadow: "0 20px 45px rgba(255,80,140,.6)",
    animation: "imageReveal 1.8s ease forwards"
  },
  image: { width: "100%", display: "block" },
  bgHeart: {
    position: "absolute",
    bottom: "-10vh",
    fontSize: "22px",
    animation: "float 10s linear infinite",
    pointerEvents: "none",
    opacity: 0.6,
    zIndex: 2
  }
};
