import { useNavigate } from "react-router-dom";
import BackButton from "@/components/common/back-button";
import PageHeader from "@/components/common/page-header";
import PostForm from "@/components/post/post-form";

const PostAddPage = () => {
  const navigate = useNavigate();

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6">
      <BackButton label="Back to my posts" onClick={() => navigate("/dashboard/posts")} />
      <PageHeader title="Write a new post" subtitle="Draft it now, publish whenever you're ready." />
      <PostForm mode="create" />
    </div>
  );
};

export default PostAddPage;
