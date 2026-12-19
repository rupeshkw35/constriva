import Link from "next/link";
import { CalendarDays, Clock, Tag, User } from "lucide-react";
import { journal, article, posts, type Post } from "@/data/resort";
import { Picture, TextLink } from "./PageBanner";
function BlogCard({ post, home }: { post: Post; home: boolean }) {
  return (
    <article>
      {home && (
        <div className="meta">
          <Clock />
          {post.readTime}
          <CalendarDays />
          {post.date}
        </div>
      )}
      <Link href={post.href}>
        <Picture photo={post} />
        <h3>{post.title}</h3>
      </Link>
      <TextLink href={post.href}>{journal.readMoreText}</TextLink>
    </article>
  );
}
export default function Blog({ home = false }: { home?: boolean }) {
  return (
    <section className={"blog " + (home ? "featured" : "")}>
      <div className="blogTitle">
        <div className="eyebrow">{journal.eyebrow}</div>
        <h2>
          {journal.headingPart1}
          <br />
          <em>{journal.headingPart2}</em>
        </h2>
      </div>
      <div className="posts">
        {Array.from({ length: home ? 1 : journal.rows }, (_, i) =>
          posts.map((post) => <BlogCard key={i + post.slug} post={post} home={home} />),
        )}
      </div>
    </section>
  );
}
export function Article() {
  return (
    <section className="article warm">
      <article>
        <div className="eyebrow">{article.eyebrow}</div>
        <h2>
          {article.headingLine1}
          <br />
          {article.headingLine2}
        </h2>
        <div className="meta">
          <CalendarDays />
          {article.date}
          <User />
          {article.author}
          <Tag />
          {article.category}
        </div>
        <Picture photo={article} />
        {article.paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
        <h3>{article.heading}</h3>
        <p>{article.intro}</p>
        <ul>
          {article.tips.map(([title, tip]) => (
            <li key={title}>
              <strong>{title}</strong> {tip}
            </li>
          ))}
        </ul>
        <h3>{article.conclusion}</h3>
        <p>{article.body}</p>
      </article>
      <aside>
        <h3>{article.recentTitle}</h3>
        {article.recent.map((p) => (
          <Link key={p.title} href={p.href}>
            <Picture photo={p} />
            <div>
              {p.title}
              <small>
                <CalendarDays />
                {p.date}
              </small>
            </div>
          </Link>
        ))}
      </aside>
    </section>
  );
}
