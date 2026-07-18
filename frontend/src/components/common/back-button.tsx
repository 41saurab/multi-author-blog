import { ArrowLeft } from "lucide-react";

const BackButton = ({ label, onClick }: { label: string; onClick: () => void }) => {
  return (
    <button onClick={onClick} className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground transition hover:text-foreground cursor-pointer">
      <ArrowLeft className="h-4 w-4" />
      {label}
    </button>
  );
};

export default BackButton;
