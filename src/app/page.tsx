
const features = [
  {
    number: "01",
    title: "Find cheaper models",
    description:
      "Discover lower-cost models that can handle your workload without compromising your quality requirements.",
  },
  {
    number: "02",
    title: "Unlock hidden savings",
    description:
      "Identify savings opportunities through prompt caching, batch processing and intelligent routing.",
  },
  {
    number: "03",
    title: "Understand your spend",
    description:
      "Get a transparent breakdown of your current AI spending and potential monthly savings.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#090c0b] text-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-7">
        <div className="text-2xl font-bold tracking-tight">
          lumen<span className="text-lime-300">.</span>
        </div>

        <div className="hidden items-center gap-8 text-sm text-gray-400 md:flex">
          <a href="#features" className="hover:text-white">Features</a>
          <a href="#how-it-works" className="hover:text-white">How it works</a>
          <a href="#about" className="hover:text-white">About</a>
        </div>

        <a
          href="#analyze"
          className="rounded-full bg-lime-300 px-5 py-3 text-sm font-semibold text-black hover:bg-lime-200"
        >
          Analyze workload ↗
        </a>
      </nav>

      <section className="mx-auto max-w-7xl px-6 pb-24 pt-24 text-center">
        <div className="mx-auto mb-8 w-fit rounded-full border border-lime-300/20 bg-lime-300/10 px-4 py-2 text-xs text-lime-300">
          ✦ AI SPENDING INTELLIGENCE
        </div>

        <h1 className="mx-auto max-w-4xl text-5xl font-bold leading-tight tracking-tight md:text-7xl">
          Your AI bill is high.
          <br />
          <span className="text-lime-300">It doesn&apos;t have to be.</span>
        </h1>

        <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-gray-400">
          Analyze your LLM workload, discover cheaper models,
          and uncover hidden savings across your AI infrastructure.
        </p>

        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <a
            href="#analyze"
            className="rounded-full bg-lime-300 px-8 py-4 font-semibold text-black transition hover:bg-lime-200"
          >
            Analyze my AI spend →
          </a>
          <a
            href="#features"
            className="rounded-full border border-white/15 px-8 py-4 text-gray-300 hover:bg-white/5"
          >
            Explore features
          </a>
        </div>

        <div className="mx-auto mt-20 grid max-w-3xl grid-cols-3 gap-4 border-y border-white/10 py-8">
          <div>
            <p className="text-2xl font-bold text-lime-300">6+</p>
            <p className="mt-2 text-xs text-gray-500">AI providers</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-lime-300">100%</p>
            <p className="mt-2 text-xs text-gray-500">Transparent math</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-lime-300">Free</p>
            <p className="mt-2 text-xs text-gray-500">To analyze</p>
          </div>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-7xl px-6 py-24">
        <div className="mb-14">
          <p className="text-sm font-semibold tracking-widest text-lime-300">
            WHY LUMEN
          </p>
          <h2 className="mt-4 text-4xl font-bold">
            Smarter spending starts here.
          </h2>
          <p className="mt-4 max-w-xl text-gray-400">
            Every token matters. Make every AI request more cost-efficient.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.number}
              className="rounded-2xl border border-white/10 bg-[#101513] p-8 transition hover:border-lime-300/40"
            >
              <p className="text-sm text-lime-300">{feature.number}</p>
              <h3 className="mt-8 text-xl font-semibold">
                {feature.title}
              </h3>
              <p className="mt-4 leading-7 text-gray-400">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section
        id="how-it-works"
        className="border-t border-white/10 px-6 py-20 text-center"
      >
        <h2 className="text-3xl font-bold">
          Make your AI spending work smarter.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-gray-400">
          Understand your workload. Compare models. Optimize costs.
        </p>
        <a
          id="analyze"
          href="/analyze"
          className="mt-8 inline-block rounded-full bg-lime-300 px-8 py-4 font-semibold text-black hover:bg-lime-200"
        >
          Get started for free →
        </a>
      </section>

      <footer
        id="about"
        className="border-t border-white/10 px-6 py-8 text-center text-sm text-gray-500"
      >
        © 2026 Lumen. Built for smarter AI infrastructure.
      </footer>
    </main>
  );
}
