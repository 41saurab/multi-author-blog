import { NavLink } from "react-router-dom";
import { Heart, MessageCircle } from "lucide-react";
import type { Post } from "@/types";
import BookmarkButton from "@/components/post/bookmark-button";

const FALLBACK_COVER = "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&q=60";

const PostCard = ({ post }: { post: Post; featured?: boolean }) => {
  const author = typeof post.author === "object" ? post.author : null;
  const category = typeof post.category === "object" ? post.category : null;

  return (
    <article className="pin-item break-inside-avoid">
      <div className="pin-card">
        <NavLink to={`/posts/${post.slug}`} className="block">
          <img src={post.coverImage || FALLBACK_COVER} alt={post.title} className="block w-full h-auto" loading="lazy" />
        </NavLink>

        <div className="pin-scrim pointer-events-none" />

        <BookmarkButton postId={post._id} variant="overlay" />

        {category && (
          <NavLink
            to={`/categories/${category.slug}`}
            className="pin-save absolute left-3 top-3 rounded-full bg-background/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-ink backdrop-blur"
          >
            {category.name}
          </NavLink>
        )}

        <NavLink
          to={`/posts/${post.slug}`}
          className="pin-save absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 text-white"
        >
          {author && (
            <span className="flex items-center gap-1.5 text-xs font-medium drop-shadow">
              <img src={author.avatar} alt={author.username} className="h-5 w-5 rounded-full object-cover ring-2 ring-white/70" />
              {author.username}
            </span>
          )}
          <span className="flex items-center gap-2 text-[11px] drop-shadow">
            <span className="inline-flex items-center gap-0.5">
              <Heart className="h-3 w-3" /> {post.likeCount}
            </span>
            <span className="inline-flex items-center gap-0.5">
              <MessageCircle className="h-3 w-3" /> {post.commentCount}
            </span>
          </span>
        </NavLink>

        {post.status !== "published" && (
          <span className="absolute left-3 bottom-3 rounded-full bg-accent px-2 py-0.5 text-[10px] font-medium text-accent-foreground">{post.status}</span>
        )}
      </div>

      <NavLink to={`/posts/${post.slug}`} className="mt-2.5 block">
        <h3 className="font-display text-[15px] font-semibold leading-snug text-ink line-clamp-2 hover:text-primary">{post.title}</h3>
      </NavLink>
      {post.desc && <p className="mt-1 text-[13px] leading-snug text-ink-soft line-clamp-2">{post.desc}</p>}
    </article>
  );
};

export default PostCard;
