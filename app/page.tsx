import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex min-h-[calc(100vh-3.5rem)] flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl mb-6">
          Guild Session #1
        </h1>
        <p className="mt-4 text-xl text-muted-foreground max-w-2xl mx-auto">
          Two-In-One Developer Best Practices: Button States & Great PRs
        </p>
      </div>

      <div className="mt-16 grid gap-8 md:grid-cols-2 max-w-4xl w-full">
        {/* Simple Button States Card */}
        <div className="rounded-xl border bg-card text-card-foreground shadow-sm flex flex-col overflow-hidden transition-all hover:shadow-md hover:border-primary/50">
          <div className="p-6 flex-1">
            <div className="rounded-full bg-blue-100 dark:bg-blue-900/30 w-12 h-12 flex items-center justify-center mb-4">
              <svg
                className="w-6 h-6 text-blue-600 dark:text-blue-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
            </div>
            <h2 className="text-2xl font-bold mb-2">Simple Button States</h2>
            <p className="text-muted-foreground mb-4">
              Master the basics of binary state changes. Learn how to handle
              idle, loading, and success states for short-lived actions.
            </p>
            <ul className="text-sm text-muted-foreground space-y-2 mb-6">
              <li className="flex items-center">
                <span className="mr-2 text-green-500">✓</span> Idle → Loading →
                Done
              </li>
              <li className="flex items-center">
                <span className="mr-2 text-green-500">✓</span> Binary state
                changes
              </li>
              <li className="flex items-center">
                <span className="mr-2 text-green-500">✓</span> Fast
                implementation
              </li>
            </ul>
          </div>
          <div className="p-6 pt-0 mt-auto">
            <Button asChild className="w-full" size="lg">
              <Link href="/simple">Explore Simple States</Link>
            </Button>
          </div>
        </div>

        {/* Complex Button States Card */}
        <div className="rounded-xl border bg-card text-card-foreground shadow-sm flex flex-col overflow-hidden transition-all hover:shadow-md hover:border-primary/50">
          <div className="p-6 flex-1">
            <div className="rounded-full bg-purple-100 dark:bg-purple-900/30 w-12 h-12 flex items-center justify-center mb-4">
              <svg
                className="w-6 h-6 text-purple-600 dark:text-purple-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                />
              </svg>
            </div>
            <h2 className="text-2xl font-bold mb-2">Complex Button States</h2>
            <p className="text-muted-foreground mb-4">
              Multi-stage, context-aware behaviors for long-running processes.
              Coordinate UI elements for a superior UX.
            </p>
            <ul className="text-sm text-muted-foreground space-y-2 mb-6">
              <li className="flex items-center">
                <span className="mr-2 text-green-500">✓</span> Multi-step
                sequences
              </li>
              <li className="flex items-center">
                <span className="mr-2 text-green-500">✓</span> Progress
                communication
              </li>
              <li className="flex items-center">
                <span className="mr-2 text-green-500">✓</span> Coordinated UI
                behavior
              </li>
            </ul>
          </div>
          <div className="p-6 pt-0 mt-auto">
            <Button asChild variant="secondary" className="w-full" size="lg">
              <Link href="/complex">Explore Complex States</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
