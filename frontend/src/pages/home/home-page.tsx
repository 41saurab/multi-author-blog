import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { NavLink } from "react-router-dom";
import { Loader2, ArrowUpRight } from "lucide-react";

import { postSvc } from "@/pages/post/post-service";
import { categorySvc } from "@/pages/category/category-service";
import PostCard from "@/components/post/post-card";
import MasonryGrid from "@/components/post/masonry-grid";
import { useAuth } from "@/hooks/use-auth";
import { cn } from "@/lib/utils";

const SORTS = [
  { value: "latest", label: "Latest" },
  { value: "popular", label: "Most read" },
  { value: "mostLiked", label: "Most liked" },
];

const FALLBACK_HERO = "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=1600&q=70";

const HomePage = () => {
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState("latest");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const LIMIT = 12;

  const { loggedInUser } = useAuth();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["public-posts", { page, sort, activeCategory }],
    queryFn: () => postSvc.listPosts({ page, limit: LIMIT, sort, ...(activeCategory ? { category: activeCategory } : {}) }),
  });

  const { data: categoriesData } = useQuery({
    queryKey: ["categories", "sidebar"],
    queryFn: () => categorySvc.listCategories(),
  });

  const posts = data?.data ?? [];
  const hero = page === 1 && !activeCategory ? posts[0] : null;
  const feed = hero ? posts.slice(1) : posts;
  const totalPages = data?.options?.pagination?.totalPages ?? 1;
  const categories = (categoriesData?.data?.categories ?? []).slice(0, 14);

  const heroAuthor = hero && typeof hero.author === "object" ? hero.author : null;
  const heroCategory = hero && typeof hero.category === "object" ? hero.category : null;

  return (
    <div className="pb-16">
      {/* Hero: the single characteristic pin, blown up, with the day's top story */}
      {isLoading && page === 1 && (
        <div className="flex h-72 items-center justify-center">
          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
        </div>
      )}

      {hero && (
        <NavLink to={`/posts/${hero.slug}`} className="group relative mx-auto mt-4 block max-w-[1600px] overflow-hidden rounded-[28px] px-4 sm:px-6">
          <div className="relative overflow-hidden rounded-[28px]">
            <img
              src={hero.coverImage || FALLBACK_HERO}
              alt={hero.title}
              className="h-[300px] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] sm:h-[420px]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 p-6 sm:p-10">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-white/80">
                {heroCategory && <span className="rounded-full bg-white/15 px-3 py-1 backdrop-blur">{heroCategory.name}</span>}
                <span>Today's top pin</span>
              </div>
              <h1 className="max-w-2xl font-display text-3xl font-semibold leading-tight text-white sm:text-5xl">{hero.title}</h1>
              {hero.desc && <p className="max-w-xl text-sm text-white/85 sm:text-base line-clamp-2">{hero.desc}</p>}
              <div className="mt-1 flex items-center justify-between">
                {heroAuthor && (
                  <span className="flex items-center gap-2 text-sm font-medium text-white">
                    <img src={heroAuthor.avatar} alt={heroAuthor.username} className="h-7 w-7 rounded-full object-cover ring-2 ring-white/60" />
                    {heroAuthor.username}
                  </span>
                )}
                <span className="inline-flex items-center gap-1 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition-colors group-hover:bg-primary/90">
                  Read pin <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </div>
          </div>
        </NavLink>
      )}

      <div className="mx-auto max-w-[1600px] px-4 sm:px-6">
        {/* Topic chips: Pinterest's iconic horizontal interest scroller */}
        {categories.length > 0 && (
          <div className="chip-scroller mt-8 flex gap-2 overflow-x-auto pb-1">
            <button
              onClick={() => {
                setActiveCategory(null);
                setPage(1);
              }}
              className={cn(
                "shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors",
                !activeCategory ? "bg-ink text-background" : "bg-muted text-ink-soft hover:bg-accent hover:text-accent-foreground"
              )}
            >
              All
            </button>
            {categories.map((cat: any) => (
              <button
                key={cat._id}
                onClick={() => {
                  setActiveCategory(cat.slug);
                  setPage(1);
                }}
                className={cn(
                  "shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors",
                  activeCategory === cat.slug ? "bg-ink text-background" : "bg-muted text-ink-soft hover:bg-accent hover:text-accent-foreground"
                )}
              >
                {cat.name}
              </button>
            ))}
          </div>
        )}

        <div className="mt-5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            {SORTS.map((s) => (
              <button
                key={s.value}
                onClick={() => {
                  setSort(s.value);
                  setPage(1);
                }}
                className={cn("rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors", sort === s.value ? "bg-secondary text-secondary-foreground" : "text-ink-soft hover:bg-muted")}
              >
                {s.label}
              </button>
            ))}
          </div>

          {!loggedInUser && (
            <NavLink to="/sign-up" className="hidden shrink-0 rounded-full border border-border px-4 py-1.5 text-xs font-medium text-ink-soft hover:border-primary/30 hover:text-primary sm:inline-block">
              Join Inkline &rarr;
            </NavLink>
          )}
        </div>

        {isLoading && page !== 1 && (
          <div className="flex h-64 items-center justify-center">
            <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
          </div>
        )}

        {isError && <p className="py-10 text-center text-sm text-destructive">Couldn't load the feed. Please try again.</p>}

        {!isLoading && !isError && posts.length === 0 && <p className="py-10 text-center text-sm text-muted-foreground">No published posts yet. Be the first to write one.</p>}

        <MasonryGrid className="mt-6">
          {feed.map((post: any) => (
            <PostCard key={post._id} post={post} />
          ))}
        </MasonryGrid>

        {totalPages > 1 && (
          <div className="mt-10 flex items-center justify-center gap-2">
            <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1} className="rounded-full border border-border px-4 py-2 text-xs font-medium disabled:opacity-40 hover:bg-muted">
              Previous
            </button>
            <span className="px-2 text-xs text-muted-foreground">
              Page {page} of {totalPages}
            </span>
            <button onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page === totalPages} className="rounded-full border border-border px-4 py-2 text-xs font-medium disabled:opacity-40 hover:bg-muted">
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;
