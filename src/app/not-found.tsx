import Link from "next/link";
import { ShieldAlert, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-24 text-center">
      <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-primary/30 bg-accent text-primary">
        <ShieldAlert className="h-7 w-7" aria-hidden="true" />
      </span>
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
        Page Not Found
      </h1>
      <p className="mt-3 text-sm text-muted-foreground sm:text-base">
        The page you requested does not exist or may have moved. Stay safe and
        return to ScamChecker.
      </p>
      <div className="mt-7 flex gap-3">
        <Link href="/">
          <Button>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Home
          </Button>
        </Link>
        <Link href="/scan">
          <Button variant="outline">Open Scanner</Button>
        </Link>
      </div>
    </div>
  );
}
