import { useNavigate, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";

import BackButton from "@/components/common/back-button";
import PageHeader from "@/components/common/page-header";
import PostForm from "@/components/post/post-form";
import { postSvc } from "./post-service";
import { tagSvc } from "@/pages/tag/tag-service";

const PostEditPage = () => {
  const { postId } = useParams();
  const navigate = useNavigate();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["post-by-id", postId],
    queryFn: () => postSvc.getPostById(postId!),
    enabled: !!postId,
  });

  const { data: tagsData } = useQuery({
    queryKey: ["post-tags", postId],
    queryFn: () => tagSvc.getTagsForPost(postId!),
    enabled: !!postId,
  });

  if (isLoading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (isError || !data?.data) {
    return (
      <div className="flex h-64 flex-col items-center justify-center gap-3">
        <p className="text-sm text-destructive">Post not found, or you don't have access to edit it.</p>
        <button onClick={() => navigate("/dashboard/posts")} className="text-sm text-muted-foreground underline">
          Back to my posts
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6">
      <BackButton label="Back to my posts" onClick={() => navigate("/dashboard/posts")} />
      <PageHeader title="Edit post" subtitle="Update your draft or published post." />
      <PostForm mode="edit" postId={postId} initialPost={data.data} initialTags={(tagsData?.data ?? []).map((t: any) => t.name)} />
    </div>
  );
};

export default PostEditPage;
