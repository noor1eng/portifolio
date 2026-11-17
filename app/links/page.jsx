export const metadata = {
  title: "NOOR. | Links",
  description: "Front-End Developer — portfolio, projects and social links.",
};

const links = [
  {
    title: "Portfolio",
    description: "Explore my projects and work",
    url: "https://portifolio-noor.netlify.app/", // غيّره بعد تصليح اسم الموقع
  },
  {
    title: "GitHub",
    description: "Code and repositories",
    url: "https://github.com/noor1eng",
  },
  {
    title: "LinkedIn",
    description: "Professional profile",
    url: "https://www.linkedin.com/in/mohammad-noor-b36420399", // حط رابط حسابك هون
  },
  {
    title: "Flavoriz",
    description: "Recipe app · Next.js, Express, MongoDB",
    url: "https://noor-recipe.netlify.app/",
  },
  {
    title: "E-commerce",
    description: "Online store · React, Laravel, MySQL",
    url: "https://e-commerce-noor.netlify.app/",
  },
];

export default function LinksPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#101110] px-5 py-12 text-[#F4F4F0]">
      <div className="w-full max-w-md">
        <header className="mb-10 text-center mt-10">
          <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-[#C6F25B] text-3xl font-black text-[#101110]">
            N
          </div>
          <h1 className="text-3xl font-bold tracking-wider">
            NOOR<span className="text-[#C6F25B]"></span>
          </h1>
          <p className="mt-2 text-gray-400">Front-End Developer</p>
          <p className="mt-1 text-sm text-gray-500">
            React.js · Next.js · Node.js
          </p>
        </header>

        <div className="space-y-3">
          {links.map((link, index) => (
            <a
              key={link.title}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`group flex items-center justify-between rounded-xl border p-5 transition-all duration-300 hover:-translate-y-1 ${
                index === 0
                  ? "border-[#C6F25B] bg-[#C6F25B] text-[#101110]"
                  : "border-white/10 bg-white/[0.04] hover:border-[#C6F25B]"
              }`}
            >
              <div>
                <h2 className="text-lg font-semibold">{link.title}</h2>
                <p
                  className={`mt-1 text-sm ${
                    index === 0 ? "text-black/60" : "text-gray-500"
                  }`}
                >
                  {link.description}
                </p>
              </div>
              <span className="text-xl">↗</span>
            </a>
          ))}
        </div>

        <footer className="mt-12 text-center text-xs text-gray-600">
          © 2026 NOOR. All rights reserved.
        </footer>
      </div>
    </main>
  );
}
