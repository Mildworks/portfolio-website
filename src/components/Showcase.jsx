import { useEffect, useState } from "react";
import imgMahalu from "../assets/MahaluSpaSS.png";
import imgExpense from "../assets/Expense Tracker2.png";
import imgTundra from "../assets/tundra-marketplaceSS.png";
import imgRanjana from "../assets/Ranjana.png";

// Project data
const projects = [
  {
    index: "01",
    title: "mahalu-spa.exe",
    desc: "A single-page website for a spa. It has a responsive layout and smooth scrolling.",
    stack: ["HTML", "CSS", "Tailwind", "JavaScript"],
    year: "2025",
    status: "LIVE",
    link: "https://mahalu-spa.vercel.app/",
    image: imgMahalu,
    screenshots: [imgMahalu],
    detail: {
      type: "Landing page",
      role: "Design and front-end development",
      features: [
        "Hero section with a booking button",
        "Service sections",
        "Smooth scrolling between sections",
        "Responsive on phone, tablet, and desktop",
      ],
      problem:
        "The spa had no online presence. Visitors could not see the services or find a way to book.",
      solution:
        "A single page that shows the services in order and puts the booking button at the top. The layout adapts to every screen size.",
    },
  },
  {
    index: "02",
    title: "expense-tracker.exe",
    desc: "A personal finance tracker built with the PERN stack to track income, expenses, and budgets.",
    stack: ["PostgreSQL", "Express", "React", "Node.js", "Tailwind"],
    year: "2026",
    status: "LIVE",
    link: "https://expense-tracker-psi-gold-21.vercel.app/login",
    image: imgExpense,
    screenshots: [imgExpense],
    detail: {
      type: "Full-stack web app",
      role: "Full-stack development",
      features: [
        "Login page",
        "Dashboard with income and expense chart",
        "Budget progress per category",
        "Income and expense records stored in PostgreSQL",
      ],
      problem:
        "Expenses were scattered across notes and chats. There was no single view of where the money went each month.",
      solution:
        "One dashboard that records every transaction and shows the monthly chart and the budget per category.",
    },
  },
  {
    index: "03",
    title: "tundra-marketplace.exe",
    desc: "A bookstore marketplace featuring a premium glassmorphism UI and persistent cart system.",
    stack: ["HTML", "Tailwind", "JavaScript", "React"],
    year: "2026",
    status: "LIVE",
    link: "https://tundra-marketplace.vercel.app/",
    image: imgTundra,
    screenshots: [imgTundra],
    detail: {
      type: "E-commerce front-end",
      role: "Design and front-end development",
      features: [
        "Glassmorphism interface",
        "Book catalog with category filter",
        "Cart that stays after refresh",
        "Responsive layout",
      ],
      problem:
        "Many online bookstores feel crowded. Readers lose their cart when the page reloads.",
      solution:
        "A calm interface with large book covers and a cart that keeps its items after a refresh.",
    },
  },
  {
    index: "04",
    title: "ranjana-resident.exe",
    desc: "A luxury residential marketing website inspired by the misty mountain landscapes of Puncak, Bogor.",
    stack: ["HTML5", "Tailwind", "JavaScript"],
    year: "2026",
    status: "LIVE",
    link: "https://ranjana-resident.vercel.app/",
    image: imgRanjana,
    screenshots: [imgRanjana],
    detail: {
      type: "Residential landing page",
      role: "Design and front-end development",
      features: [
        "Hero section with a misty mountain theme",
        "Glass-style header",
        "Sections for location and residence info",
        "Responsive on phone, tablet, and desktop",
      ],
      problem:
        "A residential project in the mountains must show its calm and luxury at first sight. Plain listing pages do not do that.",
      solution:
        "A landing page that opens with the Puncak landscape and leads the visitor to the residence information step by step.",
    },
  },
];


const crtStyles = `
.cmd-load{animation:cmd-load .7s steps(20,end) both}
@keyframes cmd-load{from{width:0}to{width:100%}}
.crt-lines{position:absolute;inset:0;pointer-events:none;opacity:0;transition:opacity .2s;
  background:repeating-linear-gradient(to bottom,rgba(0,0,0,0) 0,rgba(0,0,0,0) 2px,rgba(0,0,0,.35) 3px,rgba(0,0,0,0) 4px);
  mix-blend-mode:multiply}
.crt-bar{position:absolute;left:0;right:0;height:18%;top:-20%;pointer-events:none;opacity:0;
  background:linear-gradient(to bottom,transparent,rgba(255,255,255,.12),transparent)}
.crt:hover .crt-lines,.crt:focus-visible .crt-lines{opacity:1}
.crt:hover .crt-bar,.crt:focus-visible .crt-bar{opacity:1;animation:crt-sweep 1.6s linear infinite}
.crt:hover .crt-img,.crt:focus-visible .crt-img{animation:crt-glitch .9s steps(1,end) infinite}
@keyframes crt-sweep{from{top:-20%}to{top:110%}}
@keyframes crt-glitch{
  0%{transform:translate(0);filter:drop-shadow(2px 0 0 rgba(255,0,60,.55)) drop-shadow(-2px 0 0 rgba(0,255,255,.55))}
  8%{transform:translate(-3px,0) skewX(-1deg);filter:drop-shadow(5px 0 0 rgba(255,0,60,.7)) drop-shadow(-5px 0 0 rgba(0,255,255,.7))}
  10%{transform:translate(2px,1px)}
  12%{transform:translate(0)}
  40%{transform:translate(0);filter:drop-shadow(1px 0 0 rgba(255,0,60,.4)) drop-shadow(-1px 0 0 rgba(0,255,255,.4))}
  52%{transform:translate(3px,0) skewX(1deg);filter:drop-shadow(-5px 0 0 rgba(255,0,60,.7)) drop-shadow(5px 0 0 rgba(0,255,255,.7))}
  54%{transform:translate(-2px,-1px)}
  56%{transform:translate(0)}
  100%{transform:translate(0);filter:drop-shadow(2px 0 0 rgba(255,0,60,.55)) drop-shadow(-2px 0 0 rgba(0,255,255,.55))}
}
@media (prefers-reduced-motion:reduce){
  .crt:hover .crt-img,.crt:focus-visible .crt-img,.crt:hover .crt-bar{animation:none}
}
`;

function Thumb({ src, alt, className = "" }) {
  if (!src) {
    return (
      <div
        className={`flex items-center justify-center aspect-[16/10] bg-gray-900 text-xs text-gray-600 ${className}`}
      >
        [ image_preview.jpg ]
      </div>
    );
  }
  return <img src={src} alt={alt} className={className} />;
}

function StatusBadge({ status }) {
  const live = status === "LIVE";
  return (
    <div className="flex items-center gap-1.5">
      <span
        className={`w-1.5 h-1.5 rounded-full ${
          live ? "bg-green-500 animate-pulse" : "bg-yellow-500"
        }`}
      />
      <span
        className={`text-[10px] font-bold tracking-wider ${
          live ? "text-green-500" : "text-yellow-500"
        }`}
      >
        {status}
      </span>
    </div>
  );
}

function WebsiteButton({ link, className = "" }) {
  if (!link) {
    return (
      <span
        className={`px-4 py-2 text-xs font-bold text-gray-600 border border-gray-800 rounded cursor-not-allowed ${className}`}
      >
        coming soon
      </span>
    );
  }
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className={`px-4 py-2 text-xs font-bold text-black bg-white rounded hover:bg-gray-200 transition-colors ${className}`}
    >
      view website
    </a>
  );
}

function DetailModal({ project, onClose }) {
  const shots = project.screenshots?.length
    ? project.screenshots
    : project.image
    ? [project.image]
    : [];
  const [active, setActive] = useState(0);
  const d = project.detail;

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`Detail ${project.title}`}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-black border border-gray-700 rounded-lg font-mono"
      >
        {/* Modal title bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-4 py-3 bg-gray-900 border-b border-gray-700">
          <span className="text-xs text-gray-400 truncate">
            C:\Users\Gema\projects\{project.title}
          </span>
          <button
            type="button"
            onClick={onClose}
            autoFocus
            aria-label="Close detail"
            className="px-2 text-sm text-gray-400 hover:text-white focus:outline-none focus-visible:ring-1 focus-visible:ring-white rounded"
          >
            [x]
          </button>
        </div>

        <div className="p-6 sm:p-8">
          {/* Image gallery */}
          <div className="border border-gray-800 rounded-lg overflow-hidden">
            <Thumb
              src={shots[active]}
              alt={`${project.title} screenshot ${active + 1}`}
              className="block w-full h-auto"
            />
          </div>
          {shots.length > 1 && (
            <div className="flex gap-2 mt-3 overflow-x-auto">
              {shots.map((s, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`Show screenshot ${i + 1}`}
                  className={`shrink-0 w-24 aspect-[16/10] rounded border overflow-hidden ${
                    i === active
                      ? "border-white"
                      : "border-gray-800 opacity-60 hover:opacity-100"
                  }`}
                >
                  <img src={s} alt="" className="w-full h-full object-contain bg-gray-900" />
                </button>
              ))}
            </div>
          )}

          {/* Title and actions */}
          <div className="mt-8 flex flex-wrap items-start justify-between gap-4">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                {project.title}
              </h3>
              <p className="text-sm text-gray-400 mt-2 max-w-xl leading-relaxed">
                {project.desc}
              </p>
            </div>
            <WebsiteButton link={project.link} />
          </div>

          {/* Project specs */}
          <div className="mt-8">
            <h4 className="text-xs text-gray-500 mb-3">specs</h4>
            <dl className="grid grid-cols-1 sm:grid-cols-2 border border-gray-800 rounded-lg divide-y sm:divide-y-0 divide-gray-800 text-sm">
              {[
                ["Type", d.type],
                ["Role", d.role],
                ["Year", project.year],
                ["Status", project.status],
              ].map(([k, v]) => (
                <div key={k} className="flex gap-4 px-4 py-3 sm:border-b sm:border-gray-800 sm:[&:nth-last-child(-n+2)]:border-b-0">
                  <dt className="w-16 shrink-0 text-gray-500">{k}</dt>
                  <dd className="text-gray-200">{v}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((s) => (
                <span
                  key={s}
                  className="px-2 py-1 text-[11px] text-gray-300 bg-gray-900 border border-gray-800 rounded"
                >
                  {s}
                </span>
              ))}
            </div>

            <ul className="mt-5 space-y-2 text-sm text-gray-300">
              {d.features.map((f) => (
                <li key={f} className="flex gap-3">
                  <span className="text-gray-600">+</span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Problem and solution */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 border border-gray-800 rounded-lg">
              <h4 className="text-xs text-red-400 mb-2">problem</h4>
              <p className="text-sm text-gray-300 leading-relaxed">{d.problem}</p>
            </div>
            <div className="p-5 border border-gray-800 rounded-lg">
              <h4 className="text-xs text-green-400 mb-2">solution</h4>
              <p className="text-sm text-gray-300 leading-relaxed">{d.solution}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Typing effect
function TypedCommand({ text }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setCount((c) => Math.min(c + 1, text.length)), 35);
    return () => clearInterval(id);
  }, [text]);

  return (
    <p className="text-xs text-gray-500 break-all">
      C:\Users\Gema\projects&gt; <span className="text-green-400">{text.slice(0, count)}</span>
      <span className="text-green-400 animate-pulse">█</span>
    </p>
  );
}

export default function Showcase() {
  const [selected, setSelected] = useState(null);
  const [active, setActive] = useState(0);
  const [command, setCommand] = useState("");
  const [message, setMessage] = useState('Ketik "help" untuk melihat perintah.');
  const [touchX, setTouchX] = useState(null);
  const total = projects.length;
  const current = projects[active];

  const go = (i) => setActive((i + total) % total);

  // Terminal commands
  const run = (raw) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    setCommand("");
    setMessage(`> ${cmd}`);
    const num = Number(cmd);
    if (Number.isInteger(num) && num >= 1 && num <= total) go(num - 1);
    else if (cmd === "next") go(active + 1);
    else if (cmd === "prev") go(active - 1);
    else if (cmd === "detail") setSelected(current);
    else if (cmd === "open" && current.link) window.open(current.link, "_blank", "noopener,noreferrer");
    else if (cmd === "help") setMessage(`Perintah: 1-${total}, next, prev, open, detail, help`);
    else setMessage(`'${cmd}' tidak dikenali. Ketik "help".`);
  };

  const onKeyDown = (e) => {
    if (e.target.tagName === "INPUT") return;
    if (e.key === "ArrowRight") go(active + 1);
    if (e.key === "ArrowLeft") go(active - 1);
  };

  const onTouchEnd = (e) => {
    if (touchX === null) return;
    const diff = e.changedTouches[0].clientX - touchX;
    if (Math.abs(diff) > 50) go(diff < 0 ? active + 1 : active - 1);
    setTouchX(null);
  };

  const chip =
    "px-3 py-1.5 text-[11px] text-gray-300 border border-gray-700 hover:bg-white hover:text-black transition-colors";

  return (
    <section id="work" className="relative bg-black py-24 border-t border-gray-800 font-mono">
      <style>{crtStyles}</style>
      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(transparent_50%,rgba(255,255,255,0.02)_50%)] bg-[length:100%_4px]" />

      <div className="relative max-w-5xl mx-auto px-6">
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
          <span>C:\Users\Gema&gt;</span>
          <span className="text-white">dir projects/</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white mt-4 mb-2 tracking-tight">Selected Work</h2>
        <p className="text-gray-400 text-sm mb-8">
          A few things I've built. Bold interfaces, clean code, and zero fluff.
        </p>

        {/* CMD window */}
        <div
          tabIndex={0}
          onKeyDown={onKeyDown}
          className="border border-gray-600 bg-black focus:outline-none focus-visible:border-green-500"
        >
          <div className="flex items-center justify-between bg-gray-200 text-black text-xs pl-3">
            <span className="truncate">C:\Windows\System32\cmd.exe - {current.title}</span>
            <span aria-hidden="true" className="flex shrink-0">
              <span className="px-3 py-1.5">_</span>
              <span className="px-3 py-1.5">□</span>
              <span className="px-3 py-1.5">×</span>
            </span>
          </div>

          <div className="md:flex">
            {/* Project list */}
            <nav className="md:w-60 shrink-0 border-b md:border-b-0 md:border-r border-gray-800 p-3">
              <p className="text-xs text-gray-500 mb-3">Directory of \projects</p>
              <div className="hidden md:flex md:flex-col overflow-x-auto gap-1">
                {projects.map((p, i) => (
                  <button
                    key={p.index}
                    type="button"
                    onClick={() => go(i)}
                    aria-current={i === active}
                    className={`shrink-0 text-left px-3 py-3 md:px-2 md:py-2 text-xs border md:border-0 ${
                      i === active
                        ? "bg-white border-white text-black font-bold"
                        : "border-gray-700 text-gray-300 md:text-gray-400 hover:bg-gray-900 hover:text-white"
                    }`}
                  >
                    {i === active ? "> " : "  "}
                    {p.title}
                    <span className="md:hidden float-right">[{p.index}]</span>
                  </button>
                ))}
              </div>
              <div className="md:hidden">
                <div className="flex items-stretch gap-2">
                  <button
                    type="button"
                    onClick={() => go(active - 1)}
                    aria-label="Previous project"
                    className="w-12 h-12 shrink-0 border border-gray-600 text-white text-lg active:bg-white active:text-black"
                  >
                    &lt;
                  </button>
                  <div className="flex-1 min-w-0 flex flex-col items-center justify-center bg-white text-black">
                    <span className="max-w-full truncate px-2 text-xs font-bold">{current.title}</span>
                    <span className="text-[10px]">
                      {active + 1} / {total}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => go(active + 1)}
                    aria-label="Next project"
                    className="w-12 h-12 shrink-0 border border-gray-600 text-white text-lg active:bg-white active:text-black"
                  >
                    &gt;
                  </button>
                </div>
                <div className="flex gap-2 mt-1">
                  {projects.map((p, i) => (
                    <button
                      key={p.index}
                      type="button"
                      onClick={() => go(i)}
                      aria-label={`Show ${p.title}`}
                      className="flex-1 py-2"
                    >
                      <span className={`block h-1 ${i === active ? "bg-green-500" : "bg-gray-700"}`} />
                    </button>
                  ))}
                </div>
              </div>
              <p className="hidden md:block text-xs text-gray-600 mt-4">{total} File(s)</p>
            </nav>

            <div className="flex-1 min-w-0">
              <div className="px-4 pt-4">
                <TypedCommand key={current.index} text={`start ${current.title}`} />
                <div className="h-1 bg-gray-900 mt-2">
                  <div key={current.index} className="cmd-load h-full bg-green-500" />
                </div>
              </div>

              {/* Project slider */}
              <div
                className="overflow-hidden touch-pan-y"
                onTouchStart={(e) => setTouchX(e.touches[0].clientX)}
                onTouchEnd={onTouchEnd}
              >
                <div
                  className="flex transition-transform duration-500 ease-out motion-reduce:transition-none"
                  style={{ transform: `translateX(-${active * 100}%)` }}
                >
                  {projects.map((p, i) => (
                    <article
                      key={p.index}
                      className={`w-full shrink-0 min-w-0 p-4 transition-[visibility] duration-500 ${
                        i === active ? "visible" : "invisible"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setSelected(p)}
                        aria-label={`Open detail ${p.title}`}
                        className="crt relative block w-full aspect-[16/9] overflow-hidden border border-gray-800 hover:border-green-500"
                      >
                        <Thumb src={p.image} alt={p.title} className="crt-img block w-full h-full object-cover object-top" />
                        <span aria-hidden="true" className="crt-lines" />
                        <span aria-hidden="true" className="crt-bar" />
                      </button>

                      <div className="mt-4 flex items-center justify-between gap-3">
                        <h3 className="text-lg font-bold text-white break-all">{p.title}</h3>
                        <StatusBadge status={p.status} />
                      </div>
                      <p className="text-sm text-gray-400 leading-relaxed mt-2">{p.desc}</p>
                      <p className="text-xs text-gray-500 mt-3">
                        STACK = {p.stack.join("; ")}
                        <br />
                        YEAR&nbsp; = {p.year}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-3">
                        <WebsiteButton link={p.link} />
                        <button type="button" onClick={() => setSelected(p)} className={chip}>
                          view detail
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Command input */}
          <div className="border-t border-gray-800 p-3">
            <p className="text-xs text-gray-500 mb-2" aria-live="polite">{message}</p>
            <label className="flex items-center gap-2 text-xs text-gray-400">
              <span>C:\&gt;</span>
              <input
                value={command}
                onChange={(e) => setCommand(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && run(command)}
                placeholder="ketik perintah, lalu Enter"
                spellCheck={false}
                autoCapitalize="none"
                className="flex-1 min-w-0 bg-transparent text-white outline-none border-b border-gray-800 focus:border-green-500 py-1"
              />
            </label>
            <div className="flex flex-wrap items-center gap-2 mt-3">
              {["prev", "next", "open", "detail", "help"].map((c) => (
                <button key={c} type="button" onClick={() => run(c)} className={chip}>
                  {c}
                </button>
              ))}
              <span className="ml-auto text-xs text-gray-600">
                [{active + 1}/{total}]
              </span>
            </div>
          </div>
        </div>

        <div className="mt-12 flex justify-center">
          <a
            href="https://github.com/Mildworks"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 text-sm font-bold text-black bg-white rounded hover:bg-gray-200 transition-colors"
          >
            view all_projects.exe
          </a>
        </div>
      </div>

      {selected && <DetailModal project={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}