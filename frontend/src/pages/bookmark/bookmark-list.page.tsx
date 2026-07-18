import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Loader2, Bookmark } from "lucide-react";
import { bookmarkSvc } from "./bookmark-service";
import PostCard from "@/components/post/post-card";
import MasonryGrid from "@/components/post/masonry-grid";
import Pagination from "@/components/Pagination";

const BookmarkListPage = () => {
  const [page, setPage] = useState(1);
  const LIMIT = 9;

  const { data, isLoading } = useQuery({
    queryKey: ["my-bookmarks", page],
    queryFn: () => bookmarkSvc.getMyBookmarks({ page, limit: LIMIT }),
  });

  const bookmarks = data?.data ?? [];
  const totalPages = data?.options?.pagination?.totalPages ?? 1;

  return (
    <div className="mx-auto max-w-[1600px] px-4 py-10 sm:px-6">
      <h1 className="font-display text-3xl font-semibold text-ink">Your bookmarks</h1>
      <p className="mt-2 text-ink-soft">Posts you've saved to read later.</p>

      {isLoading && (
        <div className="flex h-48 items-center justify-center">
          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
        </div>
      )}

      {!isLoading && bookmarks.length === 0 && (
        <div className="mt-10 flex flex-col items-center gap-3 text-center">
          <Bookmark className="h-8 w-8 text-muted-foreground" />
          <p className="text-sm text-muted-foreground">You haven't bookmarked anything yet.</p>
          <NavLink to="/" className="text-sm text-primary hover:underline">
            Browse posts
          </NavLink>
        </div>
      )}

      <MasonryGrid className="mt-8">{bookmarks.map((bookmark: any) => bookmark.post && <PostCard key={bookmark._id} post={bookmark.post} />)}</MasonryGrid>

      <Pagination page={page} totalPages={totalPages} setPage={setPage} />
    </div>
  );
};

export default BookmarkListPage;
