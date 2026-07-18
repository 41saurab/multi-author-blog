import { NavLink } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import { categorySvc } from "./category-service";

const CategoryListPage = () => {
  const { data, isLoading } = useQuery({
    queryKey: ["categories", "browse"],
    queryFn: () => categorySvc.listCategories(),
  });

  const categories = data?.data?.categories ?? [];

  return (
    <div className="mx-auto max-w-[1600px] px-4 py-10 sm:px-6">
      <h1 className="font-display text-3xl font-semibold text-ink">Categories</h1>
      <p className="mt-2 text-ink-soft">Browse posts by topic.</p>

      {isLoading && (
        <div className="flex h-48 items-center justify-center">
          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
        </div>
      )}

      {!isLoading && categories.length === 0 && <p className="mt-8 text-sm text-muted-foreground">No categories yet.</p>}

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((cat: any) => (
          <NavLink key={cat._id} to={`/categories/${cat.slug}`} className="group rounded-3xl border border-border/70 bg-card p-5 transition-colors hover:border-primary/30">
            <h3 className="font-display text-lg font-semibold text-ink group-hover:text-primary">{cat.name}</h3>
            {cat.desc && <p className="mt-1 line-clamp-2 text-sm text-ink-soft">{cat.desc}</p>}
            <p className="mt-3 text-xs font-medium text-muted-foreground">{cat.postCount} posts</p>
          </NavLink>
        ))}
      </div>
    </div>
  );
};

export default CategoryListPage;
