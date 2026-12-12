import { useEffect, useId, useRef, useState } from "react";
import { FaStar } from "react-icons/fa6";
import {
  LuLayoutTemplate,
  LuMonitorSmartphone,
  LuMousePointerClick,
  LuTabletSmartphone,
  LuSwatchBook,
  LuUsers,
} from "react-icons/lu";

const photos = Object.values(
  import.meta.glob("../assets/about-photo.{png,jpg,jpeg,webp}", {
    eager: true,
    import: "default",
  }),
);
const photo = photos[0];

const bio =
  "BSIT student at the Polytechnic University of the Philippines, Taguig Campus, aspiring to become a frontend developer and UI/UX designer. Passionate about turning ideas into clean, easy-to-use, and good-looking websites, from Figma designs to working code. Pays close attention to the small details that make a product simple and enjoyable to use. Always learning about user-centered design, responsive layouts, and modern web technologies, and eager to work with teams and grow with every opportunity.";

const skills = [
  { title: "Page Layout", icon: LuLayoutTemplate },
  { title: "Web Design", icon: LuMonitorSmartphone },
  { title: "Prototyping", icon: LuMousePointerClick },
  { title: "Responsive Design", icon: LuTabletSmartphone },
  { title: "Design Systems", icon: LuSwatchBook },
  { title: "User Research", icon: LuUsers },
];

const interests = [
  "UI/UX Design",
  "Graphic Design",
  "Web Design",
  "Frontend Development",
  "Web Development",
];

const RHINESTONE_PATHS = [
  // A
  "M7 105 C3 122 19 135 37 124 C58 110 84 47 108 19 C114 12 121 11 118 23 L93 98 C89 110 95 117 106 109 L117 98",
  "M38 87 C58 77 82 76 104 82",

  // b
  "M117 98 C132 73 152 30 145 20 C136 9 123 49 119 75 C116 91 111 110 125 114 C139 117 155 98 151 88 C147 77 133 87 135 96 C140 105 153 105 163 94",

  // o
  "M163 94 C170 79 185 77 191 85 C200 97 184 117 170 114 C157 111 157 101 163 94",
  "M190 84 C181 95 193 103 204 94",

  // u
  "M204 94 C207 89 212 81 215 79 C212 91 199 112 211 114 C222 116 233 98 240 82 C235 95 228 111 239 113 C249 113 257 102 264 91",

  // t
  "M264 91 C274 74 282 50 284 42 C274 64 254 104 266 112 C276 120 290 105 298 99",
  "M251 77 C263 74 280 73 294 74",

  // M
  "M311 110 C302 125 321 132 335 115 C354 94 358 43 377 25 C393 10 398 27 389 50 L366 109 C382 79 407 31 419 31 C437 30 419 73 405 109 C421 83 444 34 457 32 C472 30 459 65 446 93 C435 117 450 121 466 105 L474 96",

  // e
  "M474 96 C485 99 501 90 497 82 C492 73 476 85 472 99 C467 117 486 122 503 110 C515 102 523 93 530 86",
];

const STONE_RADIUS = 3.4;
const STONE_SPACING = 9.4;

function RhinestoneTitle({ text, play }) {
  const id = useId().replace(/:/g, "");
  const pathsRef = useRef(null);
  const [stones, setStones] = useState([]);

  const [reduced] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      if (!pathsRef.current) return;

      const points = [];

      pathsRef.current.querySelectorAll("path").forEach((path) => {
        const length = path.getTotalLength();
        const count = Math.max(1, Math.round(length / STONE_SPACING));

        for (let i = 0; i <= count; i++) {
          const point = path.getPointAtLength((i / count) * length);

          const overlapping = points.some(
            (stone) =>
              Math.hypot(stone.x - point.x, stone.y - point.y) <
              STONE_RADIUS * 2,
          );

          if (!overlapping) {
            points.push({
              x: point.x,
              y: point.y,
            });
          }
        }
      });

      setStones(points);
    });

    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div
      className={`relative w-full max-w-sm lg:w-[126.67%] lg:max-w-none ${
        play ? "is-playing" : ""
      }`}
    >
      <h2 aria-label={text} className="m-0">
        <svg
          aria-hidden="true"
          viewBox="0 0 540 140"
          className="rhinestone-reveal block w-full overflow-visible"
        >
          <defs>
            <radialGradient id={`${id}-stone`} cx="30%" cy="25%" r="85%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="20%" stopColor="#f5f5f5" />
              <stop offset="40%" stopColor="#c8cbd0" />
              <stop offset="60%" stopColor="#858b92" />
              <stop offset="80%" stopColor="#d9dce1" />
              <stop offset="100%" stopColor="#747a82" />
            </radialGradient>

            <linearGradient
              id={`${id}-facet`}
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="50%" stopColor="#d6d9de" />
              <stop offset="100%" stopColor="#737981" />
            </linearGradient>
          </defs>

          <g ref={pathsRef} fill="none" stroke="none" opacity="0">
            {RHINESTONE_PATHS.map((path, i) => (
              <path key={i} d={path} />
            ))}
          </g>

          {stones.map(({ x, y }, i) => (
            <g key={i} transform={`translate(${x} ${y})`}>
              <circle
                cx="0.4"
                cy="0.7"
                r={STONE_RADIUS + 0.2}
                fill="#000000"
                opacity="0.35"
              />

              <circle
                r={STONE_RADIUS}
                fill={`url(#${id}-stone)`}
                stroke="#e8e8e8"
                strokeWidth="0.3"
              />

              <path
                d="M-2.4 -0.6 L-0.9 -2.5 L1.7 -1.8 L2.5 0.3 L0.6 2.4 L-1.7 1.7 Z"
                fill={`url(#${id}-facet)`}
                opacity="0.55"
              />

              <path
                d="M-0.9 -2.5 L0.2 -0.4 L2.5 0.3 M0.2 -0.4 L-1.7 1.7 M0.2 -0.4 L0.6 2.4"
                fill="none"
                stroke="#ffffff"
                strokeWidth="0.25"
                opacity="0.55"
              />

              <ellipse
                cx="-1.2"
                cy="-1.4"
                rx="1"
                ry="0.6"
                transform="rotate(-35 -1.2 -1.4)"
                fill="#ffffff"
                opacity="0.95"
              />
            </g>
          ))}
        </svg>
      </h2>

      {!reduced && (
        <span
          aria-hidden="true"
          className="rhinestone-star pointer-events-none absolute top-[12%] z-10 -translate-x-1/2"
        >
          <span className="rhinestone-star-hop block">
            <FaStar className="size-5 text-primary drop-shadow-[0_0_6px_var(--color-primary)] md:size-6" />
          </span>
        </span>
      )}
    </div>
  );
}

export default function About() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      id="about"
      className="relative flex min-h-svh items-center overflow-hidden bg-neutral px-6 py-24 text-neutral-content lg:pl-24"
    >
      <div
        aria-hidden="true"
        className="lace absolute inset-y-0 left-0 hidden md:block"
      />

      <div
        className={`mx-auto grid w-full max-w-7xl gap-10 transition-opacity duration-700 motion-reduce:opacity-100 motion-reduce:transition-none lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1.3fr)_auto_minmax(0,1fr)] lg:gap-x-10 lg:gap-y-16 ${
          visible ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="flex flex-col gap-6 lg:col-start-1 lg:row-span-2 lg:row-start-1">
          <RhinestoneTitle text="About Me" play={visible} />

          <figure className="about-polaroid w-full max-w-sm self-start">
            <div className="about-polaroid-photo aspect-[4/3] overflow-hidden">
              {photo ? (
                <img
                  src={photo}
                  alt="Grace Anne Lim"
                  className="block size-full object-cover"
                />
              ) : (
                <div className="grid size-full place-items-center bg-base-200 text-sm text-base-content">
                  Photo
                </div>
              )}
            </div>

            <figcaption>Grace Anne Lim</figcaption>
          </figure>

          <p className="w-full max-w-md self-start text-justify text-sm leading-relaxed">
            {bio}
          </p>
        </div>

        <div className="lg:col-start-2 lg:row-start-1 lg:pl-16 xl:pl-34">
          <h3 className="text-lg font-extrabold uppercase">Education</h3>
          <p className="mt-3 text-sm font-bold">
            Polytechnic University of the Philippines - Taguig Campus
          </p>
          <p className="mt-2 text-sm italic">
            Bachelor of Science in Information Technology
          </p>
        </div>

        <div className="lg:col-start-2 lg:row-start-2 lg:pl-16 xl:pl-34">
          <h3 className="text-lg font-extrabold uppercase">Technical Skills</h3>
          <div
            data-visible={visible}
            className="mt-4 grid grid-cols-2 gap-y-4 sm:grid-cols-3"
          >
            {skills.map(({ title, icon: Icon }, i) => (
              <div
                key={title}
                className="stat min-w-0 place-items-center px-1 py-2 text-center"
              >
                <div className="stat-value text-primary">
                  <span className="skill-pop inline-block" style={{ "--i": i }}>
                    <span className="skill-float inline-block">
                      <Icon aria-hidden="true" className="size-8" />
                    </span>
                  </span>
                </div>
                <div className="stat-desc text-sm text-balance text-neutral-content opacity-100">
                  {title}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          aria-hidden="true"
          className="divider divider-horizontal mx-0 hidden before:hidden after:w-0 after:border-l-2 after:border-dotted after:border-base-content/60 after:bg-transparent lg:col-start-3 lg:row-span-2 lg:row-start-1 lg:flex lg:translate-x-6 xl:translate-x-10"
        >
          <FaStar className="size-3.5 text-base-content" />
        </div>

        {/* Areas of interest */}
        <div className="lg:col-start-4 lg:row-start-1 lg:pl-8 xl:pl-12">
          <h3 className="text-lg font-extrabold uppercase">
            Areas of Interest
          </h3>

          <div className="mt-4 flex flex-col gap-2">
            {[interests.slice(0, 3), interests.slice(3)].map((row, i) => (
              <ul key={i} className="flex flex-nowrap items-center gap-1.5">
                {row.map((interest, j) => (
                  <li
                    key={interest}
                    style={{
                      "--r": ["-5deg", "4deg", "-3deg", "6deg", "-4deg"][
                        i * 3 + j
                      ],
                    }}
                    className="interest-badge badge badge-outline h-auto min-w-0 rounded-full border border-solid border-base-content/60 px-2 py-1 text-center text-xs whitespace-normal text-neutral-content"
                  >
                    {interest}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>

        <div className="lg:col-start-4 lg:row-start-2 lg:pl-8 xl:pl-12">
          {" "}
          <h3 className="text-lg font-extrabold uppercase">Certification</h3>
          <p className="mt-3 text-sm">
            National Certificate II - Computer System Servicing
          </p>
        </div>
      </div>
    </section>
  );
}
