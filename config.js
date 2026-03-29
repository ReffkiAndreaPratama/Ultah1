/**
 * ✨ EDIT THIS FILE to customize the birthday greeting! ✨
 *
 * This is the ONLY file you need to modify.
 * No need to touch HTML, CSS, or any other JavaScript files.
 *
 * AVAILABLE SECTION TYPES:
 *   "greeting"      → Opening greeting with recipient's name
 *   "announcement"  → Birthday announcement text
 *   "chatbox"       → Chat message with typing animation
 *   "ideas"         → Sequential text reveals, one by one
 *   "quote"         → Styled quote card with optional author
 *   "countdown"     → Animated 3-2-1 countdown
 *   "stars"         → Twinkling stars background
 *   "fireworks"     → Colorful firework sparks burst
 *   "balloons"      → Floating balloon animation
 *   "profile"       → Profile photo with birthday wish
 *   "confetti"      → Confetti burst animation
 *   "closing"       → Closing message with replay button
 *
 * HOW TO USE:
 *   REMOVE a section  → Delete its object from the sections array
 *   DUPLICATE          → Copy-paste any section object
 *   REORDER            → Move the section object up/down in the array
 *   EDIT TEXT          → Change the string values
 */

const CONFIG = {
  // ── Recipient Info ────────────────────────────────────────────
  name: "Cindy Aprilianti",
  photo: "./img/vara.png",       // Place your photo in the img/ folder
  music: "./music/hbd.mpeg",      // Place your music in the music/ folder

  // ── Theme Colors ──────────────────────────────────────────────
  // A toggle button lets the viewer switch between dark & light mode.
  colors: {
    primary: "#f472b6",           // Main accent color (rose pink)
    accent: "#60a5fa",            // Secondary accent color (sky blue)
    dark: {
      background: "#0f172a",      // Slate 900
      text: "#f1f5f9",            // Slate 100
    },
    light: {
      background: "#fafaf9",      // Stone 50
      text: "#1e293b",            // Slate 800
    },
  },

  // ── Default Color Mode ────────────────────────────────────────
  // Options: "dark" or "light"
  defaultMode: "dark",

  // ── Sections ──────────────────────────────────────────────────
  // Add, remove, duplicate, or reorder as you wish!
  sections: [
    {
      type: "greeting",
      title: "Halooo",
      subtitle: "Selamat datang di pesta ulang tahun si gamon! 😏",
    },
    {
      type: "countdown",
      from: 3,                    // Countdown from this number
      goText: "🎉",              // Text shown after countdown ends
    },
    {
      type: "announcement",
      text: "🎉 It's your birthday!! :D 🎂",
    },
    {
      type: "chatbox",
      message:
        "Selamat ulang tahun! Semoga di tahun ini kamu bisa fokus sama hal lain dan tidak terus galau hidup sendiri 😂 (just kidding... atau gak?) Anyway, you deserve all the happiness!",
      buttonText: "Kirim",
    },
    {
      type: "ideas",
      lines: [
        "Kamu mau tahu rahasia bahagia?",
        "Bukan karena ada orang lain.",
        "Tapi karena <strong>kamu udah cukup awesome</strong>.",
        "Percaya diri itu kunci,",
        "Dan kamu sudah punya semuanya! <span>💪</span>",
      ],
      bigLetters: "SO",
    },
    {
      type: "quote",
      text: "Jangan khawatir soal status hubungan. Kamu adalah relationship goals untuk diri sendiri! 💪✨",
      author: "- Teman yang peduli",
    },
    {
      type: "stars",
      count: 40,
    },
    {
      type: "tulip",
      count: 50,
    },
    {
      type: "profile",
      wishTitle: "Happy Birthday!",
      wishText: "Semoga tahun ini dimulai petualangan baru yang lebih seru daripada liburan ke mall sendirian! 🎉",
    },
    {
      type: "fireworks",
      count: 24,
    },
    {
      type: "confetti",
      count: 9,
    },
    {
      type: "closing",
      text: "Okay, now come back and tell me if you liked it.",
      replayText: "Or click, if you want to watch it again.",
    },
  ],
};
