import { articles } from "@/lib/articles";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Calendar, Clock } from "lucide-react";

interface ArticlePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  return (
    <main className="flex-grow pt-32 pb-20">
      <article className="container max-w-4xl mx-auto">
        <Link
          href="/journal"
          className="inline-flex items-center gap-2 text-[var(--color-primary)]/60 hover:text-[var(--color-primary)] mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Journal
        </Link>

        <div className="space-y-6 text-center mb-12">
          <span className="inline-block px-3 py-1 border border-[var(--color-primary)]/20 rounded-full text-xs font-medium text-[var(--color-primary)]/60 uppercase tracking-wider">
            {article.category}
          </span>
          <h1 className="text-3xl md:text-5xl font-[family-name:var(--font-heading)] text-[var(--color-primary)] leading-tight">
            {article.title}
          </h1>
          <div className="flex items-center justify-center gap-6 text-sm text-[var(--color-primary)]/60">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>{article.date}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>{article.readTime}</span>
            </div>
          </div>
        </div>

        {article.image && (
          <div className="relative aspect-video w-full rounded-[32px] overflow-hidden mb-12 bg-gray-100">
            <Image
              src={article.image}
              alt={article.title}
              fill
              className="object-cover"
              priority
            />
          </div>
        )}

        <div
          className="prose prose-xl prose-headings:font-[family-name:var(--font-heading)] prose-headings:font-bold prose-headings:text-[var(--color-primary)] prose-p:text-[var(--color-primary)]/80 prose-p:leading-loose prose-strong:text-[var(--color-primary)] prose-li:text-[var(--color-primary)]/80 max-w-2xl mx-auto"
          dangerouslySetInnerHTML={{ __html: article.content }}
        />
      </article>
    </main>
  );
}
