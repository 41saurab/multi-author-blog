import { NavLink } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import { tagSvc } from "./tag-service";

const TagListPage = () => {
  const { data, isLoading } = useQuery({
    queryKey: ["tags", "browse"],
    queryFn: () => tagSvc.listTags({ limit: 100 }),
  });

  const tags = data?.data ?? [];

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-3xl font-semibold text-ink">Tags</h1>
      <p className="mt-2 text-ink-soft">Explore posts by topic tag.</p>

      {isLoading && (
        <div className="flex h-48 items-center justify-center">
          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
        </div>
      )}

      {!isLoading && tags.length === 0 && <p className="mt-8 text-sm text-muted-foreground">No tags yet.</p>}

      <div className="mt-8 flex flex-wrap gap-2.5">
        {tags.map((tag: any) => (
          <NavLink key={tag._id} to={`/tags/${tag.slug}`} className="rounded-full border border-border/70 bg-card px-4 py-2 text-sm text-ink-soft transition-colors hover:border-primary/30 hover:text-primary">
            #{tag.name} <span className="text-xs text-muted-foreground">({tag.postCount})</span>
          </NavLink>
        ))}
      </div>
    </div>
  );
};

export default TagListPage;
