import { ArrowUpRight } from 'lucide-react'

import type { Post } from '../content'
import { cx } from '../lib/cx'
import { Link } from '../lib/router'
import { Badge } from './Badge'

// Real photo cover for each post, matched by slug.
export const covers: Record<string, string> = {
  'five-post-ideas': '/images/blog-post-ideas.jpg',
  'new-brand-kit-service': '/images/blog-brand-kit.jpg',
  'small-ad-budget': '/images/blog-ad-budget.jpg',
  'design-tips-for-flyers': '/images/blog-flyers.jpg',
  'banner-printing-guide': '/images/blog-banner-print.jpg',
  'cafe-case-study': '/images/blog-cafe.jpg',
}
const fallbackCover = '/images/blog-post-ideas.jpg'

export function coverFor(slug: string, _list?: { slug: string }[]) {
  return covers[slug] ?? fallbackCover
}

/** Photo cover with a slow zoom on hover of the enclosing `group`. */
export function PostCover({ background, tag, className }: { background: string; tag?: string; className?: string }) {
  return (
    <div className={cx('relative overflow-hidden', className)}>
      <div aria-hidden className="absolute inset-0 transition-transform duration-700 group-hover:scale-110" style={{ background: `url(${background}) center / cover no-repeat` }} />
      {tag ? (
        <Badge tone="glass" className="absolute left-4 top-4">
          {tag}
        </Badge>
      ) : null}
    </div>
  )
}

/** Blog teaser card: cover, title, optional excerpt, date and read time. */
export function PostCard({ post, cover, excerpt = false, className }: { post: Post; cover: string; excerpt?: boolean; className?: string }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className={cx('depth group relative flex h-full flex-col overflow-hidden rounded-card bg-surface transition-[background-color,transform,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:bg-surface-2 hover:shadow-[0_22px_45px_-28px_rgb(23_20_60/0.45)]', className)}
    >
      <PostCover background={cover} tag={post.tag} className="h-[180px]" />
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-[20px] font-semibold leading-snug tracking-[-0.025em] text-balance transition-colors duration-300 group-hover:text-violet-text">{post.title}</h3>
        {excerpt ? <p className="mt-2 text-[15px] leading-relaxed text-muted text-pretty">{post.excerpt}</p> : null}
        <div className="mt-auto flex items-center pt-6 text-[13px] text-muted">
          {post.date} · {post.read} read
          <ArrowUpRight
            className="ml-auto size-5 text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg"
            aria-hidden
          />
        </div>
      </div>
    </Link>
  )
}
