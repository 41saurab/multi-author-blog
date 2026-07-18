import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { formatDistanceToNow } from "date-fns";
import { CornerDownRight, Loader2, Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

import { commentSvc } from "@/pages/comment/comment-service";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import DeleteDialog from "@/components/dialog/delete-dialog";
import type { Comment } from "@/types";

const CommentComposer = ({ postId, parentComment = null, onDone, placeholder = "Share your thoughts..." }: { postId: string; parentComment?: string | null; onDone?: () => void; placeholder?: string }) => {
  const { loggedInUser } = useAuth();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [content, setContent] = useState("");

  const { mutate: submit, isPending } = useMutation({
    mutationFn: () => commentSvc.createComment({ post: postId, content, parentComment }),
    onSuccess: () => {
      setContent("");
      queryClient.invalidateQueries({ queryKey: ["comments", postId] });
      queryClient.invalidateQueries({ queryKey: ["post"] });
      onDone?.();
      toast.success("Comment posted");
    },
    onError: () => toast.error("Could not post comment"),
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loggedInUser) {
      navigate(`/login?redirectTo=${encodeURIComponent(window.location.pathname)}`);
      return;
    }
    if (!content.trim()) return;
    submit();
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2">
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder={loggedInUser ? placeholder : "Sign in to join the conversation"}
        disabled={!loggedInUser}
        rows={3}
        className="w-full resize-none rounded-2xl border border-border bg-card px-4 py-3 text-sm outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30 disabled:opacity-60"
      />
      <div className="flex justify-end gap-2">
        {onDone && (
          <Button type="button" variant="ghost" size="sm" onClick={onDone}>
            Cancel
          </Button>
        )}
        <Button type="submit" size="sm" disabled={isPending || !content.trim()}>
          {isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : "Post"}
        </Button>
      </div>
    </form>
  );
};

const CommentItem = ({ comment, postId, depth = 0 }: { comment: Comment; postId: string; depth?: number }) => {
  const { loggedInUser } = useAuth();
  const queryClient = useQueryClient();
  const [replying, setReplying] = useState(false);
  const [editing, setEditing] = useState(false);
  const [editContent, setEditContent] = useState(comment.content);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const isOwner = loggedInUser && loggedInUser._id === comment.author?._id;

  const { mutate: saveEdit, isPending: saving } = useMutation({
    mutationFn: () => commentSvc.updateComment(comment._id, editContent),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["comments", postId] });
      setEditing(false);
      toast.success("Comment updated");
    },
  });

  const { mutate: remove, isPending: deleting } = useMutation({
    mutationFn: () => commentSvc.deleteComment(comment._id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["comments", postId] });
      queryClient.invalidateQueries({ queryKey: ["post"] });
      toast.success("Comment deleted");
    },
  });

  return (
    <div className={depth > 0 ? "ml-6 border-l border-border/70 pl-4 sm:ml-10" : ""}>
      <div className="flex gap-3 py-4">
        <img src={comment.author?.avatar} alt={comment.author?.username} className="h-8 w-8 shrink-0 rounded-full object-cover" />
        <div className="flex-1">
          <div className="flex items-baseline gap-2">
            <span className="text-sm font-medium text-ink">{comment.author?.username}</span>
            <span className="text-xs text-muted-foreground">{formatDistanceToNow(new Date(comment.createdAt), { addSuffix: true })}</span>
            {comment.isEdited && <span className="text-xs text-muted-foreground">(edited)</span>}
          </div>

          {editing ? (
            <div className="mt-2 flex flex-col gap-2">
              <textarea value={editContent} onChange={(e) => setEditContent(e.target.value)} rows={2} className="w-full resize-none rounded-2xl border border-border bg-card px-3 py-2 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30" />
              <div className="flex gap-2">
                <Button size="sm" disabled={saving} onClick={() => saveEdit()}>
                  {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : "Save"}
                </Button>
                <Button size="sm" variant="ghost" onClick={() => setEditing(false)}>
                  Cancel
                </Button>
              </div>
            </div>
          ) : (
            <p className="mt-1 text-sm leading-relaxed text-ink-soft">{comment.content}</p>
          )}

          {!editing && (
            <div className="mt-1.5 flex items-center gap-4 text-xs text-muted-foreground">
              <button onClick={() => setReplying((v) => !v)} className="inline-flex items-center gap-1 hover:text-primary">
                <CornerDownRight className="h-3.5 w-3.5" /> Reply
              </button>
              {isOwner && (
                <>
                  <button onClick={() => setEditing(true)} className="inline-flex items-center gap-1 hover:text-primary">
                    <Pencil className="h-3.5 w-3.5" /> Edit
                  </button>
                  <button onClick={() => setConfirmDelete(true)} className="inline-flex items-center gap-1 hover:text-destructive">
                    <Trash2 className="h-3.5 w-3.5" /> Delete
                  </button>
                </>
              )}
            </div>
          )}

          {replying && (
            <div className="mt-3">
              <CommentComposer postId={postId} parentComment={comment._id} onDone={() => setReplying(false)} placeholder={`Reply to ${comment.author?.username}...`} />
            </div>
          )}
        </div>
      </div>

      {comment.replies && comment.replies.length > 0 && (
        <div>
          {comment.replies.map((reply) => (
            <CommentItem key={reply._id} comment={reply} postId={postId} depth={depth + 1} />
          ))}
        </div>
      )}

      <DeleteDialog
        open={confirmDelete}
        onClose={() => setConfirmDelete(false)}
        loading={deleting}
        title="Delete comment?"
        btnLabel="Delete"
        description="This will also remove any replies to this comment. This cannot be undone."
        onConfirm={() => {
          remove();
          setConfirmDelete(false);
        }}
      />
    </div>
  );
};

const CommentSection = ({ postId }: { postId: string }) => {
  const { data, isLoading } = useQuery({
    queryKey: ["comments", postId],
    queryFn: () => commentSvc.getCommentsByPost(postId, { limit: 50 }),
  });

  const comments: Comment[] = data?.data ?? [];

  return (
    <div className="mt-10">
      <h2 className="mb-4 font-display text-xl font-semibold text-ink">Comments {comments.length > 0 && <span className="text-muted-foreground">({comments.length})</span>}</h2>

      <CommentComposer postId={postId} />

      {isLoading && (
        <div className="flex h-24 items-center justify-center">
          <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
        </div>
      )}

      {!isLoading && comments.length === 0 && <p className="mt-6 text-sm text-muted-foreground">No comments yet. Be the first to share your thoughts.</p>}

      <div className="mt-2 divide-y divide-border/70">
        {comments.map((comment) => (
          <CommentItem key={comment._id} comment={comment} postId={postId} />
        ))}
      </div>
    </div>
  );
};

export default CommentSection;
