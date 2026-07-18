export const HeadingComponent = ({ label }: { label: string }) => {
  return <h1 className="text-2xl font-semibold">{label}</h1>;
};

export const HeadingCount = ({ totalCount }: { totalCount: number }) => {
  return <p className="mt-0.5 text-sm text-muted-foreground">{totalCount} total</p>;
};
