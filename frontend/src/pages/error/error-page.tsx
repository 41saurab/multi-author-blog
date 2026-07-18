import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";

const ErrorPage = () => {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-background px-4 overflow-hidden">
      <div className="absolute inset-0 -z-10 opacity-10 bg-[radial-gradient(circle,var(--primary)_1px,transparent_1px)]" />
      <Card className="w-full max-w-md text-center shadow-lg border">
        <CardHeader>
          <div className="mx-auto mb-4 flex h-18 w-18 items-center justify-center rounded-full bg-muted">
            <span className="text-3xl font-bold">404</span>
          </div>

          <CardTitle className="text-2xl font-semibold">Page not found</CardTitle>

          <CardDescription>The page you’re looking for doesn’t exist or has been moved.</CardDescription>
        </CardHeader>

        <CardContent className="flex flex-col gap-3">
          <Button className="cursor-pointer" onClick={() => navigate("/")}>
            Go back home
          </Button>

          <Button className="cursor-pointer" variant="outline" onClick={() => navigate(-1)}>
            Go back
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default ErrorPage;
