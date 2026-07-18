import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Loader2, Pencil, Trash2, X, Check } from "lucide-react";
import { toast } from "sonner";
import { useForm } from "react-hook-form";
import * as Yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";

import { categorySvc } from "./category-service";
import { InputComponent, InputLabelComponent } from "@/components/form/form-components";
import { FormBtnComponent } from "@/components/buttons/button-component";
import { Field, FieldGroup } from "@/components/ui/field";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import PageHeader from "@/components/common/page-header";
import DeleteDialog from "@/components/dialog/delete-dialog";
import { setErrorInfo } from "@/utilities/helpers";

const categoryDTO = Yup.object({
  name: Yup.string().required("Category name is required").min(2).max(60),
  desc: Yup.string().max(300).optional(),
});

const CategoryManagePage = () => {
  const queryClient = useQueryClient();
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValues, setEditValues] = useState({ name: "", desc: "" });

  const { data, isLoading } = useQuery({
    queryKey: ["categories", "admin"],
    queryFn: () => categorySvc.listCategories(),
  });

  const categories = data?.data?.categories ?? [];

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
    setError,
  } = useForm({ resolver: yupResolver(categoryDTO) });

  const { mutate: createCategory, isPending: creating } = useMutation({
    mutationFn: (values: any) => categorySvc.createCategory(values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
      toast.success("Category created");
      reset({ name: "", desc: "" });
    },
    onError: (exception: any) => setErrorInfo(exception, setError),
  });

  const { mutate: updateCategory, isPending: updating } = useMutation({
    mutationFn: ({ id, values }: { id: string; values: any }) => categorySvc.updateCategory(id, values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
      toast.success("Category updated");
      setEditingId(null);
    },
    onError: (exception: any) => toast.error(exception?.data?.message || "Could not update category"),
  });

  const { mutate: deleteCategory, isPending: deleting } = useMutation({
    mutationFn: (id: string) => categorySvc.deleteCategory(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
      toast.success("Category deleted");
    },
    onError: (exception: any) => toast.error(exception?.data?.message || "Could not delete category"),
  });

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6">
      <PageHeader title="Manage categories" subtitle="Admin-only: create and edit the categories writers can publish under." />

      <Card className="mb-8">
        <CardHeader>
          <CardTitle>New category</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit((values) => createCategory(values))}>
            <FieldGroup>
              <Field className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field>
                  <InputLabelComponent htmlFor="name" label="Name" />
                  <InputComponent control={control} errorMsg={errors.name?.message} name="name" placeholder="e.g. Engineering" type="text" />
                </Field>
                <Field>
                  <InputLabelComponent htmlFor="desc" label="Description (optional)" />
                  <InputComponent control={control} errorMsg={errors.desc?.message} name="desc" placeholder="Short description" type="text" />
                </Field>
              </Field>
              <Field>
                <FormBtnComponent label="Add category" loading={creating} />
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>

      {isLoading && (
        <div className="flex h-32 items-center justify-center">
          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
        </div>
      )}

      {!isLoading && (
        <div className="divide-y divide-border/70 overflow-hidden rounded-3xl border border-border/70">
          {categories.map((cat: any) =>
            editingId === cat._id ? (
              <div key={cat._id} className="flex items-center gap-2 bg-card p-4">
                <input value={editValues.name} onChange={(e) => setEditValues((v) => ({ ...v, name: e.target.value }))} className="h-9 flex-1 rounded-2xl border border-border bg-input/50 px-3 text-sm outline-none focus-visible:border-ring" />
                <input value={editValues.desc} onChange={(e) => setEditValues((v) => ({ ...v, desc: e.target.value }))} placeholder="Description" className="h-9 flex-1 rounded-2xl border border-border bg-input/50 px-3 text-sm outline-none focus-visible:border-ring" />
                <button disabled={updating} onClick={() => updateCategory({ id: cat._id, values: editValues })} className="rounded-md p-2 text-moss hover:bg-moss/10">
                  {updating ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" />}
                </button>
                <button onClick={() => setEditingId(null)} className="rounded-md p-2 text-muted-foreground hover:bg-muted">
                  <X className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <div key={cat._id} className="flex items-center justify-between gap-4 bg-card p-4">
                <div>
                  <p className="font-medium text-ink">{cat.name}</p>
                  {cat.desc && <p className="text-xs text-muted-foreground">{cat.desc}</p>}
                  <p className="text-xs text-muted-foreground">{cat.postCount} posts</p>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => {
                      setEditingId(cat._id);
                      setEditValues({ name: cat.name, desc: cat.desc || "" });
                    }}
                    className="rounded-md p-2 text-muted-foreground hover:bg-muted hover:text-foreground"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button onClick={() => setDeleteId(cat._id)} className="cursor-pointer rounded-md p-2 text-muted-foreground hover:bg-destructive/10 hover:text-destructive">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )
          )}
        </div>
      )}

      <DeleteDialog
        open={!!deleteId}
        onClose={() => setDeleteId(null)}
        loading={deleting}
        title="Delete category?"
        btnLabel="Delete"
        description="Categories with posts still assigned to them can't be deleted - reassign those posts first."
        onConfirm={() => {
          if (deleteId) deleteCategory(deleteId);
          setDeleteId(null);
        }}
      />
    </div>
  );
};

export default CategoryManagePage;
