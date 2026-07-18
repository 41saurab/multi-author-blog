import { NavLink } from "react-router-dom";
import { Button } from "../ui/button";
import { Spinner } from "../ui/spinner";
import { Plus } from "lucide-react";

export const FormBtnComponent = ({ label, loading }: { label: string; loading: boolean }) => {
  return (
    <>
      {!loading ? (
        <Button type="submit" className="cursor-pointer">
          {label}
        </Button>
      ) : (
        <Button disabled>
          <Spinner className="size-4" />
        </Button>
      )}
    </>
  );
};

export const AddButton = ({ to, label }: { to: string; label: string }) => {
  return (
    <NavLink to={to} className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">
      <Plus className="h-4 w-4" />
      Add {label}
    </NavLink>
  );
};
