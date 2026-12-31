import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="mx-auto flex min-h-screen w-full max-w-3xl flex-col px-6">
      <header className="flex items-center justify-between border-b py-4">
        <span className="text-lg font-semibold">WorkBot</span>
        <Link href="/settings" className={buttonVariants({ variant: "link" })}>
          Settings
        </Link>
      </header>
      <main className="flex flex-1 flex-col items-center justify-center gap-6 text-center">
        <h1 className="text-3xl font-bold">Welcome to WorkBot</h1>
        <p className="max-w-md text-muted-foreground">
          WorkBot is an enterprise workflow platform, built week by week during
          Plank&apos;s AI FDE course.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/settings" className={buttonVariants({ size: "lg" })}>
            View settings
          </Link>
          <a
            href="/api/health"
            className={buttonVariants({ variant: "outline", size: "lg" })}
          >
            Check health
          </a>
        </div>
      </main>
    </div>
  );
}
