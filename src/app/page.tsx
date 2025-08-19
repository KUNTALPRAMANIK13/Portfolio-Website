import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import {
  Card as UiCard,
  CardContent,
  CardDescription,
  CardTitle,
} from "@/components/ui/card";
import { buttonClasses } from "@/components/ui/button";
// Removed unused social icon imports
import {
  FaGithub,
  FaEnvelope,
  FaArrowUpRightFromSquare,
} from "react-icons/fa6";

type Project = {
  title: string;
  description: string;
  link: string;
  tags?: string[];
  repo?: string;
};

const projects: Project[] = [
  {
    title: "TrueFeedback",
    description:
      "An anonymous feedback platform created to encourage open and honest communication. Gemini-powered suggestions help craft thoughtful responses, while NextAuth OTP authentication and Zod validation keep submissions secure and reliable.",
    tags: ["Next.js", "NextAuth", "Gemini"],
    link: "https://anonymous-feedback-kappa.vercel.app/",
    repo: "https://github.com/KUNTALPRAMANIK13/Anonymous-Feedback",
  },
  {
    title: "Real Estate Management",
    description:
      "Real estate listings with image uploads, JWT/Firebase/Google OAuth authentication, and MongoDB-backed CRUD operations.",
    tags: ["Next.js", "MongoDB", "Firebase/OAuth"],
    link: "https://real-state-ptnc.vercel.app/",
    repo: "https://github.com/KUNTALPRAMANIK13/Real-State",
  },
  {
    title: "Crypto Wallet Generator",
    description:
      "Client-side Ethereum & Solana wallet generator from a BIP39 seed; multiple derivation paths, secure key reveal/copy, and zero-server processing.",
    tags: ["React", "BIP39", "Ethereum/Solana"],
    link: "https://web3-wallet-three.vercel.app/",
    repo: "https://github.com/KUNTALPRAMANIK13/Web3Wallet",
  },
  {
    title: "Blood Bank App",
    description:
      "Blood inventory management app with JWT authentication, CRUD for donors/stock, and optional inventory data uploads.",
    tags: ["React", "JWT", "CRUD"],
    link: "https://example.com/",
    repo: "https://github.com/KUNTALPRAMANIK13/Blood_Bank",
  },
  {
    title: "Mega Blog",
    description:
      "React blog platform with Appwrite authentication and database; create posts and upload images to share articles and media.",
    tags: ["React", "Appwrite", "Cloudinary"],
    link: "https://example.com/",
    repo: "https://github.com/KUNTALPRAMANIK13/Mega-Blog",
  },
];

export default function Home() {
  return (
    <section className="relative space-y-16">
      {/* Decorative background */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)] bg-grid text-black/10 dark:text-white/10"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full blur-3xl opacity-20 dark:opacity-15 bg-[conic-gradient(at_50%_50%,theme(colors.indigo.500),theme(colors.sky.500),theme(colors.cyan.400),theme(colors.indigo.500))]"
      />
      {/* Hero */}
      <div className="flex flex-col gap-5">
        <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-[var(--primary)] dark:text-white [text-wrap:balance] dark:[text-shadow:0_1px_1px_rgba(0,0,0,0.6)]">
          Hi, I’m Kuntal Pramanik
        </h1>
        <p className="text-balance text-base sm:text-lg text-black/80 dark:text-white/80 max-w-2xl">
          Backend, Cloud, and DevOps enthusiast (fresher) focused on building
          reliable APIs, automating deployments, and running apps in the cloud.
          I enjoy clean architecture, observability, and platform fundamentals.
        </p>
        <div className="flex flex-wrap gap-2">
          <Badge>🔧 Backend</Badge>
          <Badge>☁️ Cloud</Badge>
          <Badge>🚀 DevOps</Badge>
          <Badge variant="default">✅ AZ-900 Certified</Badge>
        </div>
        <div className="flex gap-3 pt-2">
          <Link
            href="#projects"
            aria-label="View Projects section"
            className={`${buttonClasses({
              variant: "default",
              size: "md",
            })} group inline-flex items-center gap-2 text-white transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] motion-safe:hover:scale-[1.02] active:scale-95 no-underline`}
          >
            <span>View Projects</span>
            <span className="inline-flex items-center">
              {/* arrow icon */}
              <svg
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M7 17L17 7" />
                <path d="M7 7h10v10" />
              </svg>
            </span>
          </Link>
          {/* Single resume download lives in the header to avoid duplicates */}
        </div>
      </div>

      {/* About */}
      <section id="about" className="scroll-mt-24">
        <UiCard>
          <CardContent className="p-6 sm:p-8">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              About
            </h2>
            <p className="mt-3 text-slate-700 dark:text-white/70 max-w-3xl">
              I’m a fresher focusing on backend engineering, cloud
              infrastructure, and DevOps. I like designing RESTful services,
              containerizing apps, writing automation for CI/CD, and deploying
              to AWS. I’m comfortable reading docs, debugging systematically,
              and keeping things simple.
            </p>
            <p className="mt-3 text-slate-700 dark:text-white/70 max-w-3xl">
              Recently, I’ve been building small-but-real projects to practice
              clean APIs, Docker-first workflows, and basic observability. I
              enjoy turning vague problems into clear tasks, writing clear
              commits and docs, and iterating quickly based on feedback.
            </p>
            <ul className="mt-3 list-disc pl-5 text-sm text-slate-700 dark:text-white/70 max-w-3xl">
              <li>Bias for simplicity: start small, measure, then optimize.</li>
              <li>Automation first: scripts and CI over manual steps.</li>
              <li>Defensive coding: useful errors, health checks, and logs.</li>
              <li>Team habits: clear PRs, helpful reviews, and tidy repos.</li>
            </ul>
            <p className="mt-3 text-slate-700 dark:text-white/70 max-w-3xl">
              I’m looking for an internship or entry-level role in Backend /
              Cloud / DevOps where I can contribute, learn fast, and ship
              reliable features.
            </p>
          </CardContent>
        </UiCard>
      </section>

      {/* Skills (separate) */}
      <section id="skills" className="space-y-6 scroll-mt-24">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
          Skills
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
          <UiCard className="h-full hover:-translate-y-0.5 transition will-change-transform">
            <CardContent className="p-5 h-full">
              <CardTitle>Backend & APIs</CardTitle>
              <ul className="mt-2 list-disc pl-5 text-sm text-slate-700 dark:text-white/70">
                <li>C++, JavaScript, TypeScript,SQL,Python,Java</li>
                <li>ReactJS, NextJS,Node.js, Express.js</li>
                <li>websocket ,REST APIs, Auth, Caching</li>
                <li>PostgreSQL, MongoDB, Prisma</li>
              </ul>
            </CardContent>
          </UiCard>
          <UiCard className="h-full hover:-translate-y-0.5 transition will-change-transform">
            <CardContent className="p-5 h-full">
              <CardTitle>Cloud & DevOps</CardTitle>
              <ul className="mt-2 list-disc pl-5 text-sm text-slate-700 dark:text-white/70">
                <li>Docker, basic Kubernetes</li>
                <li>Nginx, Linux, shell</li>
                <li>GitHub Actions (CI/CD)</li>
                <li>AWS basics: EC2, S3</li>
                <li>Azure fundamentals</li>
                <li>GCP</li>
              </ul>
            </CardContent>
          </UiCard>
          <UiCard className="h-full hover:-translate-y-0.5 transition will-change-transform">
            <CardContent className="p-5 h-full">
              <CardTitle>Tooling & Monitoring</CardTitle>
              <ul className="mt-2 list-disc pl-5 text-sm text-slate-700 dark:text-white/70">
                <li>Git, conventional commits</li>
                <li>Testing basics</li>
                <li>Prometheus/Grafana basics</li>
                <li>CloudWatch logs/metrics</li>
              </ul>
            </CardContent>
          </UiCard>
          <UiCard className="h-full hover:-translate-y-0.5 transition will-change-transform">
            <CardContent className="p-5 h-full">
              <CardTitle>Currently learning</CardTitle>
              <ul className="mt-2 list-disc pl-5 text-sm text-slate-700 dark:text-white/70">
                <li>Kubernetes fundamentals & Helm</li>
                <li>Terraform for IaC on AWS</li>
                <li>System design & scalability</li>
                <li>Prometheus/Grafana</li>
              </ul>
            </CardContent>
          </UiCard>
          <UiCard className="h-full hover:-translate-y-0.5 transition will-change-transform">
            <CardContent className="p-5 h-full">
              <CardTitle id="certifications">Certifications</CardTitle>
              <ul className="mt-2 list-disc pl-5 text-sm text-black/70 dark:text-white/70">
                <li>Microsoft Certified: Azure Fundamentals (AZ-900)</li>
                <li>Data Structures in C++ with Coding Ninjas</li>
                <li>SQL Skills (Intermediate and Basic)</li>
              </ul>
            </CardContent>
          </UiCard>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="space-y-6 scroll-mt-24">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
          Projects
        </h1>
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5 items-stretch">
          {projects.map((p) => (
            <li key={p.title} className="group h-full">
              <UiCard className="h-full flex flex-col hover:-translate-y-0.5 transition will-change-transform">
                <CardContent className="flex flex-col h-full gap-3">
                  <CardTitle>{p.title}</CardTitle>
                  <CardDescription className="mt-0">
                    {p.description}
                  </CardDescription>
                  {p.tags && p.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {p.tags.map((t) => (
                        <span
                          key={t}
                          className="inline-flex items-center rounded-full border border-[var(--border)] bg-[color:var(--surface)] px-2.5 py-0.5 text-xs text-slate-700 dark:text-white/80"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                  <div className="mt-auto pt-2 flex items-center justify-between gap-3">
                    <a
                      href={p.link}
                      target="_blank"
                      rel="noreferrer noopener"
                      title={`Open ${p.title}`}
                      aria-label={`Open ${p.title}`}
                      className="group inline-flex items-center gap-2 h-8 px-3 rounded-full border border-[var(--border)] bg-[color:var(--surface)] text-sm text-foreground hover:bg-black/5 dark:hover:bg-white/5 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] motion-safe:hover:scale-[1.02] active:scale-95 no-underline"
                    >
                      <span>View project</span>
                      <FaArrowUpRightFromSquare className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                    {p.repo && (
                      <a
                        href={p.repo}
                        target="_blank"
                        rel="noreferrer noopener"
                        title="View source on GitHub"
                        aria-label={`${p.title} source code`}
                        className="group inline-flex items-center justify-center rounded-full border border-[var(--border)] bg-[color:var(--surface)] h-8 w-8 hover:bg-black/5 dark:hover:bg-white/5 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] motion-safe:hover:scale-105 active:scale-95 no-underline"
                      >
                        <FaGithub className="h-4 w-4 transition-colors group-hover:text-black dark:group-hover:text-white" />
                      </a>
                    )}
                  </div>
                </CardContent>
              </UiCard>
            </li>
          ))}
        </ul>
      </section>

      {/* Resume */}

      {/* Contact */}
      <section id="contact" className="space-y-6 scroll-mt-24">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
          Contact
        </h1>
        <p className="text-black/70 dark:text-white/70 max-w-2xl">
          Want to work together or just say hi? Email me and I’ll get back soon.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <a
            className={`${buttonClasses({
              variant: "default",
              size: "md",
            })} group inline-flex items-center gap-2 text-white transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] motion-safe:hover:scale-[1.02] active:scale-95 no-underline`}
            href="mailto:kuntalpramanik964@gmail.com"
            aria-label="Email me"
          >
            <FaEnvelope className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            <span>Email me</span>
          </a>
        </div>
      </section>
    </section>
  );
}
