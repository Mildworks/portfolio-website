import { useEffect, useState } from "react";
import imgMahalu from "../assets/MahaluSpaSS.png";
import imgExpense from "../assets/Expense Tracker2.png";
import imgTundra from "../assets/tundra-marketplaceSS.png";
import imgRanjana from "../assets/Ranjana.png";

/*
  Cara menambah screenshot di halaman detail:
  isi array "screenshots" dengan gambar hasil import.
  Kalau kosong, halaman detail memakai "image" sebagai satu-satunya gambar.
*/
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
        {/* Title bar */}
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
          {/* Gallery */}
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

          {/* Specs */}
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

export default function Showcase() {
  const [selected, setSelected] = useState(null);

  return (
    <section
      id="work"
      className="relative bg-black py-24 border-t border-gray-800 font-mono"
    >
      <style>{crtStyles}</style>

      {/* CRT scanlines */}
      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(transparent_50%,rgba(255,255,255,0.02)_50%)] bg-[length:100%_4px]" />

      <div className="relative max-w-5xl mx-auto px-6">
        {/* Header */}
        <div className="mb-16">
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
            <span>C:\Users\Gema&gt;</span>
            <span className="text-white">dir projects/</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mt-4 tracking-tight">
            Selected Work
          </h2>
          <p className="text-gray-400 mt-2 text-sm max-w-lg">
            A few things I've built. Bold interfaces, clean code, and zero fluff.
          </p>
        </div>

        {/* Project rows: gambar bergantian kiri dan kanan */}
        <div className="space-y-20">
          {projects.map((p, i) => (
            <article
              key={p.index}
              className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 items-center"
            >
              {/* Image */}
              <button
                type="button"
                onClick={() => setSelected(p)}
                aria-label={`Open detail ${p.title}`}
                className={`crt group relative md:col-span-7 border border-gray-800 rounded-lg overflow-hidden hover:border-gray-500 transition-colors ${
                  i % 2 === 1 ? "md:order-2" : ""
                }`}
              >
                <Thumb
                  src={p.image}
                  alt={p.title}
                  className="crt-img block w-full h-auto opacity-90 group-hover:opacity-100 transition-opacity duration-300"
                />
                <span aria-hidden="true" className="crt-lines" />
                <span aria-hidden="true" className="crt-bar" />
              </button>

              {/* Content */}
              <div className={`md:col-span-5 ${i % 2 === 1 ? "md:order-1" : ""}`}>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs text-gray-500 font-bold">[{p.index}]</span>
                  <StatusBadge status={p.status} />
                </div>

                <h3 className="text-xl font-bold text-white mb-3">{p.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed mb-5">{p.desc}</p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {p.stack.map((s) => (
                    <span
                      key={s}
                      className="px-2 py-1 text-[10px] font-medium text-gray-400 bg-gray-900 rounded border border-gray-800"
                    >
                      {s}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-5 border-t border-gray-800">
                  <WebsiteButton link={p.link} />
                  <button
                    type="button"
                    onClick={() => setSelected(p)}
                    className="px-4 py-2 text-xs font-bold text-white border border-gray-600 rounded hover:border-white hover:bg-gray-900 transition-colors"
                  >
                    view detail
                  </button>
                  <span className="ml-auto text-xs text-gray-600">{p.year}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* GitHub Link */}
        <div className="mt-20 flex justify-center">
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

      {selected && (
        <DetailModal project={selected} onClose={() => setSelected(null)} />
      )}
    </section>
  );
}