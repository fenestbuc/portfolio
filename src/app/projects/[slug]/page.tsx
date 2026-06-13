import { data } from "../../../data";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";

export function generateStaticParams() {
  return data.projects.map((p) => ({
    slug: p.name.toLowerCase().replace(/\s+/g, "-"),
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = data.projects.find((p) => p.name.toLowerCase().replace(/\s+/g, "-") === slug);
  
  if (!project) return {};

  return {
    title: `${project.name} | Vaibhav Sharma`,
    description: project.description,
    openGraph: {
      images: [`/api/og?title=${encodeURIComponent(project.name)}&subtitle=${encodeURIComponent('Project by Vaibhav Sharma')}`]
    }
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = data.projects.find(
    (p) => p.name.toLowerCase().replace(/\s+/g, "-") === slug
  );

  if (!project) return notFound();

  return (
    <main className="min-h-screen bg-[#030303] text-neutral-50 px-6 py-32">
      <div className="max-w-4xl mx-auto space-y-12">
        <Link href="/" className="text-neutral-500 hover:text-white transition-colors">
          &larr; Back home
        </Link>
        <h1 className="text-5xl md:text-7xl font-semibold tracking-tighter text-white">
          {project.name}
        </h1>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1.5 text-xs font-semibold tracking-wide uppercase rounded-full bg-neutral-900 border border-neutral-800 text-neutral-300"
            >
              {tag}
            </span>
          ))}
        </div>
        
        {project.image && (
          <div className="relative w-full h-[400px] md:h-[600px] rounded-3xl overflow-hidden border border-neutral-800">
            <Image
              src={project.image}
              alt={project.name}
              fill
              className="object-cover"
            />
          </div>
        )}

        <div className="text-xl md:text-2xl leading-relaxed text-neutral-300">
          {project.description}
        </div>

        {project.name === "NavDhan" && (
          <div className="space-y-6 pt-8 border-t border-neutral-800">
            <h2 className="text-3xl font-medium">Architecture Overview</h2>
            <p className="text-neutral-400 text-lg">
              NavDhan bypasses traditional data silos by directly integrating with B2B e-commerce platforms. 
              The proprietary identity layer constructs alternate credit pathways, connecting NBFCs with verified MSME transactional data.
            </p>
          </div>
        )}

        {project.name === "Hermes Agent" && (
          <div className="space-y-6 pt-8 border-t border-neutral-800">
            <h2 className="text-3xl font-medium">Memora RAG Architecture</h2>
            <p className="text-neutral-400 text-lg">
              Hermes utilizes an advanced RAG (Retrieval-Augmented Generation) pipeline known as Memora. 
              It actively listens to workspace context, caches findings locally via SQLite/JSON indices, and injects 
              hyper-relevant code snippets natively into the 262K context window.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}