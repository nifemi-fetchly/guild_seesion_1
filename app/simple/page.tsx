import { SimpleButtonDemo } from "@/components/simple-button-demo";

export default function SimpleButtonPage() {
  return (
    <div className="container max-w-5xl py-12 mx-auto px-4 sm:px-6">
      <div className="mb-10 text-center">
        <h1 className="text-3xl font-bold tracking-tight mb-4 sm:text-4xl">
          Simple Button States
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto text-lg pt-1">
          The minimum set of visual and behavioral changes to communicate action
          activity.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-start">
        <div>
          <h2 className="text-2xl font-semibold mb-6">Characteristics</h2>
          <ul className="space-y-4">
            <li className="flex items-start">
              <div className="mr-3 mt-1 h-6 w-6 flex-none rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center text-sm font-bold">
                1
              </div>
              <div>
                <h3 className="font-medium">Binary State Changes</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Simple toggle between idle, loading, and done states. Ideal
                  for quick actions.
                </p>
              </div>
            </li>
            <li className="flex items-start">
              <div className="mr-3 mt-1 h-6 w-6 flex-none rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center text-sm font-bold">
                2
              </div>
              <div>
                <h3 className="font-medium">Minimal UI Feedback</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Uses standard icons (spinner, checkmark) and text changes. No
                  complex progress bars needed.
                </p>
              </div>
            </li>
            <li className="flex items-start">
              <div className="mr-3 mt-1 h-6 w-6 flex-none rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center text-sm font-bold">
                3
              </div>
              <div>
                <h3 className="font-medium">Prevents Double Submission</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Button disables immediately upon click to prevent duplicate
                  API requests.
                </p>
              </div>
            </li>
          </ul>

          <div className="mt-8 p-6 bg-muted/30 rounded-lg border">
            <h3 className="font-medium mb-2">Example Flow</h3>
            <div className="flex items-center gap-2 text-sm font-mono text-muted-foreground">
              <span className="bg-background px-2 py-1 rounded border">
                Idle
              </span>
              <span>→</span>
              <span className="bg-background px-2 py-1 rounded border">
                Loading...
              </span>
              <span>→</span>
              <span className="bg-background px-2 py-1 rounded border text-green-600 dark:text-green-400">
                Done!
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <SimpleButtonDemo />

          <div className="text-sm text-muted-foreground p-4 bg-muted/20 rounded-lg italic">
            &quot;Communicate activity clearly and prevent duplicate user
            actions.&quot;
          </div>
        </div>
      </div>
    </div>
  );
}
