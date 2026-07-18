import { useParams, NavLink, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Loader2, Eye } from "lucide-react";
import { format } from "date-fns";

import { postSvc } from "./post-service";
import { tagSvc } from "@/pages/tag/tag-service";
import { useAuth } from "@/hooks/use-auth";
import LikeButton from "@/components/post/like-button";
import BookmarkButton from "@/components/post/bookmark-button";
import CommentSection from "@/components/comment/comment-section";

const PostDetailPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { loggedInUser } = useAuth();

  const {
    data,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["post", slug],
    queryFn: () => postSvc.getPostBySlug(slug!),
    enabled: !!slug,
    retry: false,
  });

  const post = data?.data;

  const { data: tagsData } = useQuery({
    queryKey: ["post-tags", post?._id],
    queryFn: () => tagSvc.getTagsForPost(post!._id),
    enabled: !!post?._id,
  });

  if (isLoading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (isError || !post) {
    return (
      <div className="flex h-[60vh] flex-col items-center justify-center gap-3 px-4 text-center">
        <p className="font-display text-xl text-ink">This post isn't available.</p>
        <p className="text-sm text-muted-foreground">It may be unpublished, or you may not have permission to view it.</p>
        <button onClick={() => navigate("/")} className="text-sm text-primary hover:underline">
          Back to home
        </button>
      </div>
    );
  }

  const author = typeof post.author === "object" ? post.author : null;
  const category = typeof post.category === "object" ? post.category : null;
  const isOwner = loggedInUser && author && loggedInUser._id === author._id;
  const tags = tagsData?.data ?? [];

  return (
    <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <div className="mb-6 flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-moss">
        {category && (
          <NavLink to={`/categories/${category.slug}`} className="hover:underline">
            {category.name}
          </NavLink>
        )}
        {post.status !== "published" && <span className="rounded-full bg-accent px-2 py-0.5 text-[10px] text-accent-foreground normal-case">{post.status === "draft" ? "Draft \u2014 only visible to you" : post.status}</span>}
      </div>

      <h1 className="font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">{post.title}</h1>
      {post.desc && <p className="mt-3 text-lg text-ink-soft">{post.desc}</p>}

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y border-border/70 py-4">
        <div className="flex items-center gap-3">
          {author && (
            <>
              <img src={author.avatar} alt={author.username} className="h-10 w-10 rounded-full object-cover" />
              <div>
                <NavLink to={`/authors/${author._id}`} className="text-sm font-medium text-ink hover:underline">
                  {author.username}
                </NavLink>
                <p className="text-xs text-muted-foreground">
                  {post.publishedAt ? format(new Date(post.publishedAt), "MMMM d, yyyy") : format(new Date(post.createdAt), "MMMM d, yyyy")}
                  <span className="mx-1.5">&middot;</span>
                  <span className="inline-flex items-center gap-1">
                    <Eye className="h-3 w-3" /> {post.viewCount} views
                  </span>
                </p>
              </div>
            </>
          )}
        </div>

        <div className="flex items-center gap-2">
          <LikeButton postId={post._id} initialCount={post.likeCount} />
          <BookmarkButton postId={post._id} />
          {isOwner && (
            <NavLink to={`/dashboard/posts/${post._id}/edit`} className="rounded-full border border-border px-3.5 py-1.5 text-sm text-ink-soft hover:border-primary/30 hover:text-primary">
              Edit
            </NavLink>
          )}
        </div>
      </div>

      {post.coverImage && (
        <div className="mt-8 overflow-hidden rounded-3xl">
          <img src={post.coverImage} alt={post.title} className="w-full object-cover" />
        </div>
      )}

      <div className="prose prose-neutral mt-8 max-w-none whitespace-pre-wrap font-serif text-[1.075rem] leading-relaxed text-ink">{post.content}</div>

      {post.images?.length > 0 && (
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {post.images.map((img: string) => (
            <img key={img} src={img} alt="" className="aspect-square rounded-2xl object-cover" />
          ))}
        </div>
      )}

      {tags.length > 0 && (
        <div className="mt-8 flex flex-wrap gap-2">
          {tags.map((tag: any) => (
            <NavLink key={tag._id} to={`/tags/${tag.slug}`} className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground hover:bg-accent">
              #{tag.name}
            </NavLink>
          ))}
        </div>
      )}

      <CommentSection postId={post._id} />
    </article>
  );
};

export default PostDetailPage;
