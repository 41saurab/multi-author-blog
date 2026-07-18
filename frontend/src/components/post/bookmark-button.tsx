import { Bookmark } from "lucide-react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { bookmarkSvc } from "@/pages/bookmark/bookmark-service";
import { useAuth } from "@/hooks/use-auth";
import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const BookmarkButton = ({ postId, variant = "pill" }: { postId: string; variant?: "pill" | "overlay" }) => {
  const { loggedInUser } = useAuth();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data } = useQuery({
    queryKey: ["bookmark-status", postId],
    queryFn: () => bookmarkSvc.getBookmarkStatus(postId),
    enabled: !!loggedInUser,
  });

  const bookmarked = data?.data?.bookmarked ?? false;

  const { mutate: toggle, isPending } = useMutation({
    mutationFn: () => bookmarkSvc.toggleBookmark(postId),
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: ["bookmark-status", postId] });
      queryClient.invalidateQueries({ queryKey: ["my-bookmarks"] });
      toast.success(res.data.bookmarked ? "Saved to your bookmarks" : "Removed from bookmarks");
    },
  });

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!loggedInUser) {
      navigate(`/login?redirectTo=${encodeURIComponent(window.location.pathname)}`);
      return;
    }
    toggle();
  };

  if (variant === "overlay") {
    return (
      <button
        onClick={handleClick}
        disabled={isPending}
        data-saved={bookmarked}
        aria-label={bookmarked ? "Saved" : "Save"}
        className={cn(
          "pin-save absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold shadow-md transition-colors",
          bookmarked ? "bg-moss text-moss-foreground" : "bg-primary text-primary-foreground hover:bg-primary/90"
        )}
      >
        <Bookmark className={cn("h-3.5 w-3.5", bookmarked && "fill-current")} />
        {bookmarked ? "Saved" : "Save"}
      </button>
    );
  }

  return (
    <button
      onClick={handleClick}
      disabled={isPending}
      className={cn("inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm transition-colors", bookmarked ? "border-moss/30 bg-moss/10 text-moss" : "border-border text-ink-soft hover:border-moss/30 hover:text-moss")}
      aria-label="Bookmark post"
    >
      <Bookmark className={cn("h-4 w-4", bookmarked && "fill-moss")} />
      {bookmarked ? "Saved" : "Save"}
    </button>
  );
};

export default BookmarkButton;
