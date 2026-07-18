import { useState } from "react";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import { postSvc } from "@/pages/post/post-service";
import { authSvc } from "@/pages/auth/auth-service";
import PostCard from "@/components/post/post-card";
import MasonryGrid from "@/components/post/masonry-grid";
import Pagination from "@/components/Pagination";

const AuthorPage = () => {
  const { id } = useParams();
  const [page, setPage] = useState(1);
  const LIMIT = 9;

  const { data: authorData } = useQuery({
    queryKey: ["author", id],
    queryFn: () => authSvc.getPublicProfile(id!),
    enabled: !!id,
    retry: false,
  });

  const { data, isLoading } = useQuery({
    queryKey: ["posts-by-author", id, page],
    queryFn: () => postSvc.listPosts({ page, limit: LIMIT, author: id }),
    enabled: !!id,
  });

  const author = authorData?.data;
  const posts = data?.data ?? [];
  const totalPages = data?.options?.pagination?.totalPages ?? 1;

  return (
    <div className="mx-auto max-w-[1600px] px-4 py-10 sm:px-6">
      <div className="flex items-center gap-4">
        {author ? (
          <>
            <img src={author.avatar} alt={author.username} className="h-16 w-16 rounded-full object-cover" />
            <div>
              <h1 className="font-display text-2xl font-semibold text-ink">{author.username}</h1>
              {author.bio && <p className="mt-1 text-sm text-ink-soft">{author.bio}</p>}
            </div>
          </>
        ) : (
          <h1 className="font-display text-2xl font-semibold text-ink">Author</h1>
        )}
      </div>

      {isLoading && (
        <div className="flex h-48 items-center justify-center">
          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
        </div>
      )}

      {!isLoading && posts.length === 0 && <p className="mt-8 text-sm text-muted-foreground">No published posts from this author yet.</p>}

      <MasonryGrid className="mt-8">
        {posts.map((post: any) => (
          <PostCard key={post._id} post={post} />
        ))}
      </MasonryGrid>

      <Pagination page={page} totalPages={totalPages} setPage={setPage} />
    </div>
  );
};

export default AuthorPage;
