import { Heart } from "lucide-react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { likeSvc } from "@/pages/post/like-service";
import { useAuth } from "@/hooks/use-auth";
import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";

const LikeButton = ({ postId, initialCount }: { postId: string; initialCount: number }) => {
  const { loggedInUser } = useAuth();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data } = useQuery({
    queryKey: ["like-status", "post", postId],
    queryFn: () => likeSvc.getPostLikeStatus(postId),
    enabled: !!loggedInUser,
  });

  const liked = data?.data?.liked ?? false;
  const count = data?.totalLikes ?? initialCount;

  const { mutate: toggle, isPending } = useMutation({
    mutationFn: () => likeSvc.togglePostLike(postId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["like-status", "post", postId] });
    },
  });

  const handleClick = () => {
    if (!loggedInUser) {
      navigate(`/login?redirectTo=${encodeURIComponent(window.location.pathname)}`);
      return;
    }
    toggle();
  };

  return (
    <button
      onClick={handleClick}
      disabled={isPending}
      className={cn("inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm transition-colors", liked ? "border-primary/30 bg-primary/10 text-primary" : "border-border text-ink-soft hover:border-primary/30 hover:text-primary")}
    >
      <Heart className={cn("h-4 w-4", liked && "fill-primary")} />
      {count}
    </button>
  );
};

export default LikeButton;
