import { resumeProjects } from "../constants";

const EveBookingPreview = () => {
  const operations = [
    ["GET", "/centres", "List diagnostic centres"],
    ["POST", "/bookings", "Create a test booking"],
    ["GET", "/bookings/{booking_id}", "Get booking details"],
    ["POST", "/payments/", "Simulate a booking payment"],
    ["POST", "/payments/webhook/", "Process payment webhook"],
  ];
  const methodStyles = {
    GET: "bg-[#61affe]",
    POST: "bg-[#49cc90]",
  };

  return (
    <div aria-hidden="true" className="aspect-[16/10] overflow-hidden bg-[#f7f8fa] p-3 sm:p-5">
      <div className="h-full overflow-hidden rounded border border-slate-300 bg-white px-3 py-2.5 text-slate-800 shadow-sm sm:px-5 sm:py-4">
        <div className="flex items-center justify-between border-b border-slate-200 pb-2">
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-[#85a93c] sm:text-lg">Swagger</span>
            <span className="text-[8px] text-slate-500 sm:text-[10px]">EVE API</span>
          </div>
          <span className="rounded border border-[#49cc90] px-2 py-1 text-[8px] font-semibold text-[#278457] sm:text-[10px]">
            Authorize
          </span>
        </div>
        <div className="py-2 sm:py-3">
          <div className="flex items-center gap-2">
            <h4 className="text-xs font-bold sm:text-base">EVE Diagnostics Booking API</h4>
            <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[7px] text-slate-600 sm:text-[9px]">1.0.0</span>
          </div>
          <p className="mt-1 text-[8px] text-slate-600 sm:text-[10px]">
            Book diagnostic tests, manage appointments, and process payments.
          </p>
        </div>
        <div className="space-y-1.5 sm:space-y-2">
          {operations.map(([method, path, summary]) => (
            <div key={path} className="flex min-w-0 items-center gap-1.5 rounded border border-slate-200 bg-[#fafafa] p-1 sm:gap-2 sm:p-1.5">
              <span className={`w-9 shrink-0 rounded px-1 py-1 text-center text-[7px] font-bold text-white sm:w-12 sm:text-[9px] ${methodStyles[method]}`}>
                {method}
              </span>
              <code className="shrink-0 text-[7px] font-bold sm:text-[9px]">{path}</code>
              <span className="truncate text-[7px] text-slate-600 sm:text-[9px]">{summary}</span>
            </div>
          ))}
        </div>
        <div className="mt-2 flex items-center justify-between border-t border-slate-200 pt-1.5 text-[7px] text-slate-500 sm:text-[9px]">
          <span>FastAPI · OpenAPI</span>
          <span>Try it out</span>
        </div>
      </div>
    </div>
  );
};

const UnbordrPreview = () => (
  <div aria-hidden="true" className="aspect-[16/10] overflow-hidden bg-white p-3 sm:p-5">
    <div className="mx-auto h-full max-w-3xl overflow-hidden border border-slate-200 bg-white">
      <div className="flex h-8 items-center gap-1.5 border-b border-slate-200 bg-slate-50 px-3">
        <span className="h-2 w-2 rounded-full bg-slate-300" />
        <span className="h-2 w-2 rounded-full bg-slate-300" />
        <span className="h-2 w-2 rounded-full bg-slate-300" />
        <span className="ml-2 text-[10px] text-slate-500">localhost:3000</span>
      </div>
      <div className="h-[calc(100%-2rem)] overflow-hidden px-5 py-5 text-slate-900 sm:px-8 sm:py-6">
        <header>
          <h4 className="text-lg font-semibold sm:text-2xl">Player data</h4>
          <p className="mt-1 text-[10px] text-slate-600 sm:text-sm">
            Upload a CSV file to process player appearances.
          </p>
        </header>
        <div className="mt-4 sm:mt-6">
          <label className="text-[10px] font-medium sm:text-sm">Upload CSV</label>
          <div className="mt-1.5 flex flex-wrap items-center gap-2 text-[9px] text-slate-700 sm:text-xs">
            <span className="rounded border border-slate-300 bg-slate-50 px-2 py-1.5 font-medium">
              Choose File
            </span>
            <span>No file chosen</span>
          </div>
        </div>
        <p className="mt-4 text-[10px] font-medium text-slate-900 underline underline-offset-2 sm:mt-5 sm:text-sm">
          Browse players
        </p>
      </div>
    </div>
  </div>
);

const ProjectVisual = ({ project }) => {
  if (project.previewType === "eve-booking-api") return <EveBookingPreview />;
  if (project.previewType === "unbordr") return <UnbordrPreview />;
  if (!project.image) return null;

  return (
    <div className="aspect-[16/10] overflow-hidden bg-[#111827]">
      <img
        src={project.image}
        alt={project.imageAlt}
        loading="lazy"
        className={`h-full w-full ${project.imageFit === "cover" ? "object-cover" : "object-contain"}`}
      />
    </div>
  );
};

const Works = () => (
  <section id="projects" className="scroll-mt-20 bg-[#050816] px-6 py-24 text-white lg:px-10">
    <div className="mx-auto max-w-7xl">
      <header className="max-w-2xl">
        <p className="text-sm font-semibold text-violet-400">Projects</p>
        <h2 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">
          A few things I&apos;ve been building.
        </h2>
        <p className="mt-5 leading-7 text-slate-400">
          A mix of full-stack builds and smaller experiments. Some are live, and some are still on GitHub.
        </p>
      </header>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {resumeProjects.map((project) => (
          <article
            key={project.title}
            className="overflow-hidden rounded-2xl border border-white/10 bg-[#0b1020] text-white shadow-sm transition-shadow hover:shadow-lg"
          >
            <ProjectVisual project={project} />

            <div className="p-6 sm:p-7">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-violet-300">{project.type}</p>
                  <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-white">{project.title}</h3>
                </div>
                {project.status && (
                  <span className="rounded-full bg-amber-300/10 px-3 py-1 text-xs font-semibold text-amber-200">
                    {project.status}
                  </span>
                )}
              </div>
              <p className="mt-4 leading-7 text-slate-300">{project.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <span key={item} className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-slate-200">
                    {item}
                  </span>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 border-t border-white/10 pt-5 text-sm font-bold">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="text-violet-300 underline decoration-violet-400/40 underline-offset-4 hover:text-white"
                >
                  GitHub ↗
                </a>
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="text-violet-300 underline decoration-violet-400/40 underline-offset-4 hover:text-white"
                  >
                    Live site ↗
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Works;
