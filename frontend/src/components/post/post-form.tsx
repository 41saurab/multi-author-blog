import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import * as Yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Loader2, X } from "lucide-react";

import { postSvc } from "@/pages/post/post-service";
import { categorySvc } from "@/pages/category/category-service";
import { tagSvc } from "@/pages/tag/tag-service";
import { Field, FieldGroup } from "@/components/ui/field";
import { InputComponent, InputLabelComponent, TextareaComponent, SelectOptionsComponent, TagInputComponent, ImageUploadComponent } from "@/components/form/form-components";
import { FormBtnComponent } from "@/components/buttons/button-component";
import { setErrorInfo } from "@/utilities/helpers";
import type { Post } from "@/types";

const postDTO = Yup.object({
  title: Yup.string().required("Title is required").min(5, "Title must be at least 5 characters").max(200, "Title must not exceed 200 characters"),
  desc: Yup.string().max(300, "Description must not exceed 300 characters").optional(),
  content: Yup.string().required("Content is required").min(20, "Content must be at least 20 characters"),
  category: Yup.string().required("Please select a category"),
  status: Yup.string().oneOf(["draft", "published", "archived"]).required(),
});

interface PostFormProps {
  mode: "create" | "edit";
  postId?: string;
  initialPost?: Post;
  initialTags?: string[];
}

const PostForm = ({ mode, postId, initialPost, initialTags = [] }: PostFormProps) => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [coverImage, setCoverImage] = useState<File | null>(null);
  const [contentImages, setContentImages] = useState<File[]>([]);
  const [tags, setTags] = useState<string[]>(initialTags);
  const [removeImages, setRemoveImages] = useState<string[]>([]);

  const { data: categoriesData } = useQuery({
    queryKey: ["categories", "form"],
    queryFn: () => categorySvc.listCategories(),
  });

  const categoryOptions = (categoriesData?.data?.categories ?? []).map((c: any) => ({ value: c._id, label: c.name }));

  const {
    control,
    handleSubmit,
    formState: { errors },
    setError,
    reset,
  } = useForm({
    resolver: yupResolver(postDTO),
    defaultValues: { title: "", desc: "", content: "", category: "", status: "draft" },
  });

  useEffect(() => {
    if (initialPost) {
      const categoryId = typeof initialPost.category === "object" ? initialPost.category._id : initialPost.category;
      reset({
        title: initialPost.title,
        desc: initialPost.desc || "",
        content: initialPost.content,
        category: categoryId,
        status: initialPost.status,
      });
    }
  }, [initialPost, reset]);

  useEffect(() => {
    if (initialTags.length) {
      setTags(initialTags);
    }
  }, [initialTags]);

  const { mutate: submitPost, isPending } = useMutation({
    mutationFn: async (formValues: any) => {
      const payload: any = { ...formValues };
      if (coverImage) payload.coverImage = coverImage;
      if (contentImages.length) payload.contentImages = contentImages;
      if (mode === "edit" && removeImages.length) payload.removeImages = removeImages;

      const response = mode === "create" ? await postSvc.createPost(payload) : await postSvc.updatePost(postId!, payload);

      const savedPostId = response.data._id;
      if (tags.length || mode === "edit") {
        await tagSvc.setPostTags(savedPostId, tags);
      }

      return response;
    },
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ["my-posts"] });
      queryClient.invalidateQueries({ queryKey: ["post", response.data.slug] });
      toast.success(mode === "create" ? "Post created" : "Post updated");
      navigate("/dashboard/posts");
    },
    onError: (exception: any) => {
      setErrorInfo(exception, setError);
    },
  });

  const onSubmit = (data: any) => submitPost(data);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
      <FieldGroup>
        <Field>
          <InputLabelComponent htmlFor="title" label="Title" />
          <InputComponent control={control} errorMsg={errors.title?.message} name="title" placeholder="Give your post a title" type="text" />
        </Field>

        <Field>
          <InputLabelComponent htmlFor="desc" label="Short description (optional)" />
          <TextareaComponent control={control} name="desc" placeholder="A one or two line summary shown on cards" errorMsg={errors.desc?.message} rows={2} />
        </Field>

        <Field className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field>
            <InputLabelComponent htmlFor="category" label="Category" />
            <SelectOptionsComponent control={control} name="category" options={categoryOptions} errorMsg={(errors.category?.message as string) || undefined} />
          </Field>

          <Field>
            <InputLabelComponent htmlFor="status" label="Status" />
            <SelectOptionsComponent control={control} name="status" options={[{ value: "draft", label: "Draft" }, { value: "published", label: "Published" }, ...(mode === "edit" ? [{ value: "archived", label: "Archived" }] : [])]} errorMsg={(errors.status?.message as string) || undefined} />
          </Field>
        </Field>

        <Field>
          <InputLabelComponent htmlFor="tags" label="Tags" />
          <TagInputComponent value={tags} onChange={setTags} />
        </Field>

        <Field>
          <InputLabelComponent htmlFor="content" label="Content" />
          <TextareaComponent control={control} name="content" placeholder="Write your post..." errorMsg={errors.content?.message} rows={14} />
        </Field>

        <Field>
          <InputLabelComponent htmlFor="coverImage" label="Cover image" />
          <ImageUploadComponent setImage={setCoverImage} thumb={coverImage || initialPost?.coverImage} name="coverImage" />
        </Field>

        {mode === "edit" && initialPost && initialPost.images?.length > 0 && (
          <Field>
            <InputLabelComponent htmlFor="images" label="Content images" />
            <div className="flex flex-wrap gap-3">
              {initialPost.images
                .filter((img) => !removeImages.includes(img))
                .map((img) => (
                  <div key={img} className="relative">
                    <img src={img} alt="" className="h-20 w-20 rounded-xl object-cover" />
                    <button type="button" onClick={() => setRemoveImages((prev) => [...prev, img])} className="absolute -right-1.5 -top-1.5 rounded-full bg-destructive p-1 text-destructive-foreground">
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                ))}
            </div>
          </Field>
        )}

        <Field>
          <InputLabelComponent htmlFor="contentImages" label="Add content images (optional)" />
          <input type="file" multiple accept="image/*" onChange={(e) => setContentImages(Array.from(e.target.files || []))} className="block w-full cursor-pointer rounded border text-sm text-gray-500 file:mr-4 file:cursor-pointer file:border-0 file:bg-[#171717] file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white hover:file:bg-[#c4c4c4]" />
        </Field>

        <Field>
          {isPending ? (
            <div className="inline-flex items-center gap-2 rounded-4xl bg-primary px-4 py-2 text-sm text-primary-foreground opacity-70">
              <Loader2 className="h-4 w-4 animate-spin" /> Saving...
            </div>
          ) : (
            <FormBtnComponent label={mode === "create" ? "Publish post" : "Save changes"} loading={false} />
          )}
        </Field>
      </FieldGroup>
    </form>
  );
};

export default PostForm;
