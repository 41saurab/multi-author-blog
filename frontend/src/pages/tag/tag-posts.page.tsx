import { useState } from "react";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import { tagSvc } from "./tag-service";
import PostCard from "@/components/post/post-card";
import MasonryGrid from "@/components/post/masonry-grid";
import Pagination from "@/components/Pagination";

const TagPostsPage = () => {
  const { slug } = useParams();
  const [page, setPage] = useState(1);
  const LIMIT = 9;

  const { data, isLoading, isError } = useQuery({
    queryKey: ["posts-by-tag", slug, page],
    queryFn: () => tagSvc.getPostsByTagSlug(slug!, { page, limit: LIMIT }),
    enabled: !!slug,
  });

  const tag = data?.data?.tag;
  const posts = data?.data?.posts ?? [];
  const totalPages = data?.options?.pagination?.totalPages ?? 1;

  return (
    <div className="mx-auto max-w-[1600px] px-4 py-10 sm:px-6">
      <h1 className="font-display text-3xl font-semibold text-ink">#{tag?.name || "Tag"}</h1>
      <p className="mt-2 text-ink-soft">Posts tagged with #{slug}.</p>

      {isLoading && (
        <div className="flex h-48 items-center justify-center">
          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
        </div>
      )}

      {isError && <p className="mt-8 text-sm text-destructive">This tag doesn't exist.</p>}

      {!isLoading && !isError && posts.length === 0 && <p className="mt-8 text-sm text-muted-foreground">No published posts with this tag yet.</p>}

      <MasonryGrid className="mt-8">
        {posts.map((post: any) => (
          <PostCard key={post._id} post={post} />
        ))}
      </MasonryGrid>

      <Pagination page={page} totalPages={totalPages} setPage={setPage} />
    </div>
  );
};

export default TagPostsPage;
