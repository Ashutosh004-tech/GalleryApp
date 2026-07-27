export default function Home(props) {
  const items = [
    {
      img: "https://images.unsplash.com/photo-1782064230154-ba47c8714d9e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwzfHx8ZW58MHx8fHx8",
      heading: "Moonlit Serenity",
      about:
        "A peaceful view of the glowing moon illuminating the night sky, capturing the beauty, silence, and mystery of nature after sunset.",
    },
    {
      img: "https://images.unsplash.com/photo-1783270167013-cb447021d518?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      heading: "Bridge to Tranquility",
      about:
        "A charming wooden bridge stretching over a calm river, surrounded by lush scenery that invites you to pause, breathe, and enjoy the quiet moments.",
    },
    {
      img: "https://images.unsplash.com/photo-1772232818798-a4b5ff9c13ff?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      heading: "Urban Glow",
      about:
        "A picturesque cityscape where modern architecture meets everyday life, showcasing the warmth, lights, and timeless charm of a beautiful town.",
    },
  ];
  return (
    <>
      <div className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50 px-5 py-12 sm:px-8 lg:px-12">
        {/* Decorative background */}
        <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-blue-300/20 blur-3xl" />
        <div className="pointer-events-none absolute -right-32 bottom-10 h-96 w-96 rounded-full bg-purple-300/20 blur-3xl" />

        <div className="relative mx-auto mt-16 flex max-w-[1500px] flex-col gap-12 lg:flex-row lg:items-center">
          {/* Left Section */}
          <div className="w-full lg:sticky lg:top-28 lg:w-[36%] lg:self-start">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-blue-500" />
              Creative image collection
            </div>

            <h1 className="mt-7 text-4xl font-black leading-[1.08] tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              Discover a world of{" "}
              <span className="bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600 bg-clip-text text-transparent">
                visual stories.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
              Explore beautiful photography, inspiring places and unforgettable
              moments—all collected in one modern gallery.
            </p>

            <button
              type="button"
              onClick={props.getRespones}
              className="group mt-9 inline-flex w-full cursor-pointer items-center justify-center gap-3 rounded-full bg-slate-950 px-8 py-4 text-base font-semibold text-white shadow-xl shadow-slate-950/20 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-600 hover:shadow-blue-600/25 sm:w-auto"
            >
              Explore Gallery
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  d="M5 12h14M13 6l6 6-6 6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <div className="mt-10 flex items-center gap-8 border-t border-slate-200 pt-6">
              <div>
                <p className="text-2xl font-bold text-slate-950">
                  {items.length}+
                </p>
                <p className="text-sm text-slate-500">Collections</p>
              </div>

              <div className="h-10 w-px bg-slate-200" />

              <div>
                <p className="text-2xl font-bold text-slate-950">HD</p>
                <p className="text-sm text-slate-500">Quality images</p>
              </div>
            </div>
          </div>

          {/* Right Section */}
          <div className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2 lg:w-[64%]">
            {items.map((el, idx) => (
              <article
                key={el.id ?? `${el.heading}-${idx}`}
                className={`group relative overflow-hidden rounded-[2rem] bg-slate-200 shadow-lg shadow-slate-900/10 ${
                  idx % 3 === 0
                    ? "h-[480px] sm:row-span-2 sm:h-[620px]"
                    : "h-[300px]"
                }`}
              >
                <img
                  src={el.img}
                  alt={el.heading || "Gallery image"}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />

                {/* Image overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/15 to-transparent transition-colors duration-500 group-hover:from-slate-950/95" />

                {/* Number */}
                <div className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-black/20 text-sm font-semibold text-white backdrop-blur-md">
                  {String(idx + 1).padStart(2, "0")}
                </div>

                {/* Content */}
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                  <div className="translate-y-2 transition-transform duration-500 group-hover:translate-y-0">
                    <p className="mb-2 text-xs font-bold uppercase tracking-[0.25em] text-blue-300">
                      Featured collection
                    </p>

                    <h2 className="text-2xl font-bold tracking-tight text-white">
                      {el.heading}
                    </h2>

                    <p className="mt-3 line-clamp-2 max-w-md text-sm leading-6 text-white/75">
                      {el.about}
                    </p>

                    <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-white opacity-0 transition-all duration-500 group-hover:opacity-100">
                      View collection
                      <span aria-hidden="true">→</span>
                    </div>
                  </div>
                </div>

                {/* Border effect */}
                <div className="pointer-events-none absolute inset-0 rounded-[2rem] ring-1 ring-inset ring-white/20" />
              </article>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
