import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Loader2, Plus, Pencil, Trash2, Eye, Heart, MessageCircle } from "lucide-react";
import { toast } from "sonner";
import { format } from "date-fns";

import { postSvc } from "./post-service";
import { HeadingComponent, HeadingCount } from "@/components/Labels/label.component";
import { AddButton } from "@/components/buttons/button-component";
import Pagination from "@/components/Pagination";
import SearchBar from "@/components/search/search-bar";
import DeleteDialog from "@/components/dialog/delete-dialog";
import { cn } from "@/lib/utils";

const STATUS_TABS = [
  { value: "", label: "All" },
  { value: "published", label: "Published" },
  { value: "draft", label: "Drafts" },
  { value: "archived", label: "Archived" },
];

const STATUS_PILL: Record<string, string> = {
  published: "bg-moss/10 text-moss",
  draft: "bg-accent text-accent-foreground",
  archived: "bg-muted text-muted-foreground",
};

const PostListPage = () => {
  const queryClient = useQueryClient();
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState("");
  const [search, setSearch] = useState("");
  const [keyword, setKeyword] = useState("");
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const LIMIT = 10;

  const { data, isLoading, isError } = useQuery({
    queryKey: ["my-posts", { page, status, keyword }],
    queryFn: () => postSvc.listMyPosts({ page, limit: LIMIT, keyword, status }),
  });

  const posts = data?.data ?? [];
  const totalPages = data?.options?.totalPages ?? 1;
  const totalCount = data?.options?.totalCount ?? 0;

  const { mutate: deletePost, isPending: deleting } = useMutation({
    mutationFn: (id: string) => postSvc.deletePost(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["my-posts"] });
      toast.success("Post deleted successfully");
    },
    onError: () => toast.error("Failed to delete post"),
  });

  useEffect(() => {
    const debounce = setTimeout(() => {
      setKeyword(search);
      setPage(1);
    }, 500);
    return () => clearTimeout(debounce);
  }, [search]);

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <HeadingComponent label="My posts" />
          <HeadingCount totalCount={totalCount} />
        </div>
        <AddButton to="/dashboard/posts/new" label="post" />
      </div>

      <div className="mb-4 flex items-center gap-2">
        {STATUS_TABS.map((tab) => (
          <button
            key={tab.value}
            onClick={() => {
              setStatus(tab.value);
              setPage(1);
            }}
            className={cn("rounded-full border px-3.5 py-1.5 text-sm transition-colors", status === tab.value ? "border-primary bg-primary/10 text-primary" : "border-border text-ink-soft hover:border-primary/30")}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <SearchBar
        search={search}
        setSearch={setSearch}
        keyword={keyword}
        setKeyword={setKeyword}
        setPage={setPage}
        onSubmit={(e: React.FormEvent) => {
          e.preventDefault();
          setKeyword(search);
          setPage(1);
        }}
        placeholder="Search your posts..."
      />

      {isLoading && (
        <div className="flex h-48 items-center justify-center">
          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
        </div>
      )}

      {isError && <p className="py-10 text-center text-sm text-destructive">Failed to load your posts.</p>}

      {!isLoading && !isError && posts.length === 0 && (
        <div className="flex h-48 flex-col items-center justify-center gap-3">
          <p className="text-sm text-muted-foreground">No posts here yet.</p>
          <NavLink to="/dashboard/posts/new" className="inline-flex items-center gap-1 text-sm text-primary hover:underline">
            <Plus className="h-3.5 w-3.5" /> Write your first post
          </NavLink>
        </div>
      )}

      {!isLoading && !isError && posts.length > 0 && (
        <div className="divide-y divide-border/70 overflow-hidden rounded-3xl border border-border/70">
          {posts.map((post: any) => (
            <div key={post._id} className="flex items-center gap-4 bg-card p-4">
              <div className="h-14 w-20 shrink-0 overflow-hidden rounded-xl bg-muted">{post.coverImage && <img src={post.coverImage} alt="" className="h-full w-full object-cover" />}</div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <NavLink to={`/posts/${post.slug}`} className="truncate font-medium text-ink hover:underline">
                    {post.title}
                  </NavLink>
                  <span className={cn("shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium capitalize", STATUS_PILL[post.status])}>{post.status}</span>
                </div>
                <p className="mt-0.5 text-xs text-muted-foreground">{format(new Date(post.createdAt), "MMM d, yyyy")}</p>
                <div className="mt-1.5 flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1">
                    <Eye className="h-3 w-3" /> {post.viewCount}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Heart className="h-3 w-3" /> {post.likeCount}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MessageCircle className="h-3 w-3" /> {post.commentCount}
                  </span>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-1">
                <NavLink to={`/dashboard/posts/${post._id}/edit`} className="rounded-md p-2 text-muted-foreground hover:bg-muted hover:text-foreground">
                  <Pencil className="h-4 w-4" />
                </NavLink>
                <button onClick={() => setDeleteId(post._id)} className="cursor-pointer rounded-md p-2 text-muted-foreground hover:bg-destructive/10 hover:text-destructive">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Pagination page={page} totalPages={totalPages} setPage={setPage} />

      <DeleteDialog
        open={!!deleteId}
        onClose={() => setDeleteId(null)}
        loading={deleting}
        title="Delete post?"
        btnLabel="Delete post"
        description="This action cannot be undone. This will permanently delete the post and its comments."
        onConfirm={() => {
          if (deleteId) deletePost(deleteId);
          setDeleteId(null);
        }}
      />
    </div>
  );
};

export default PostListPage;
