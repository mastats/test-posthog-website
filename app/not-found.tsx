import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-4 text-center">
      <p className="bg-gradient-to-r from-primary to-accent bg-clip-text text-7xl font-black tracking-tighter text-transparent">
        404
      </p>
      <h1 className="mt-4 text-2xl font-bold tracking-tight">Page not found</h1>
      <p className="mt-2 text-muted-foreground">
        The page you&rsquo;re looking for drifted off into the nebula. Try one of
        these instead.
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
        <Link href="/" className={cn(buttonVariants())}>
          Back home
        </Link>
        <Link href="/store" className={cn(buttonVariants({ variant: "outline" }))}>
          Visit the store
        </Link>
        <Link
          href="/autocapture-lab"
          className={cn(buttonVariants({ variant: "ghost" }))}
        >
          Autocapture Lab
        </Link>
      </div>
    </div>
  );
}
