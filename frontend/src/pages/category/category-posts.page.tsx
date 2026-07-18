import { useState } from "react";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import { postSvc } from "@/pages/post/post-service";
import { categorySvc } from "./category-service";
import PostCard from "@/components/post/post-card";
import MasonryGrid from "@/components/post/masonry-grid";
import Pagination from "@/components/Pagination";

const CategoryPostsPage = () => {
  const { slug } = useParams();
  const [page, setPage] = useState(1);
  const LIMIT = 9;

  const { data: categoryData } = useQuery({
    queryKey: ["category", slug],
    queryFn: () => categorySvc.getCategoryBySlug(slug!),
    enabled: !!slug,
  });

  const { data, isLoading } = useQuery({
    queryKey: ["posts-by-category", slug, page],
    queryFn: () => postSvc.listPosts({ page, limit: LIMIT, category: slug }),
    enabled: !!slug,
  });

  const category = categoryData?.data;
  const posts = data?.data ?? [];
  const totalPages = data?.options?.pagination?.totalPages ?? 1;

  return (
    <div className="mx-auto max-w-[1600px] px-4 py-10 sm:px-6">
      <h1 className="font-display text-3xl font-semibold text-ink">{category?.name || "Category"}</h1>
      {category?.desc && <p className="mt-2 max-w-xl text-ink-soft">{category.desc}</p>}

      {isLoading && (
        <div className="flex h-48 items-center justify-center">
          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
        </div>
      )}

      {!isLoading && posts.length === 0 && <p className="mt-8 text-sm text-muted-foreground">No published posts in this category yet.</p>}

      <MasonryGrid className="mt-8">
        {posts.map((post: any) => (
          <PostCard key={post._id} post={post} />
        ))}
      </MasonryGrid>

      <Pagination page={page} totalPages={totalPages} setPage={setPage} />
    </div>
  );
};

export default CategoryPostsPage;
