import { ComplexButtonDemo } from "@/components/complex-button-demo";

export default function ComplexButtonPage() {
  return (
    <div className="container max-w-5xl py-12 mx-auto px-4 sm:px-6">
      <div className="mb-10 text-center">
        <h1 className="text-3xl font-bold tracking-tight mb-4 sm:text-4xl">
          Complex Button States
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto text-lg pt-1">
          Multi-stage, context-aware behaviors that guide users through long
          processes.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-start">
        <div className="order-2 md:order-1">
          <h2 className="text-2xl font-semibold mb-6">Characteristics</h2>
          <ul className="space-y-4">
            <li className="flex items-start">
              <div className="mr-3 mt-1 h-6 w-6 flex-none rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 flex items-center justify-center text-sm font-bold">
                1
              </div>
              <div>
                <h3 className="font-medium">Context-Aware Feedback</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Button labels change dynamically (Uploading → Processing →
                  Finalizing) to explain exactly what the system is doing.
                </p>
              </div>
            </li>
            <li className="flex items-start">
              <div className="mr-3 mt-1 h-6 w-6 flex-none rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 flex items-center justify-center text-sm font-bold">
                2
              </div>
              <div>
                <h3 className="font-medium">Coordinated UI Locking</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Input fields are disabled during the process to prevent data
                  conflicts. Tooltips or text explain why.
                </p>
              </div>
            </li>
            <li className="flex items-start">
              <div className="mr-3 mt-1 h-6 w-6 flex-none rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 flex items-center justify-center text-sm font-bold">
                3
              </div>
              <div>
                <h3 className="font-medium">Clear Progress Indication</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Visual cues like progress bars and stage steps reassurance the
                  user that the system hasn&apos;t hanged.
                </p>
              </div>
            </li>
          </ul>

          <div className="mt-8 p-6 bg-muted/30 rounded-lg border">
            <h3 className="font-medium mb-2">Example Flow</h3>
            <div className="flex flex-col gap-2 text-sm font-mono text-muted-foreground">
              <div className="flex items-center gap-2">
                <span className="w-4 h-4 rounded-full border border-current opacity-50"></span>
                <span>Submit</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-0.5 h-4 bg-border ml-2"></span>
              </div>
              <div className="flex items-center gap-2 text-foreground">
                <span className="w-4 h-4 rounded-full border-2 border-primary border-t-transparent animate-spin"></span>
                <span>Uploading...</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-0.5 h-4 bg-border ml-2"></span>
              </div>
              <div className="flex items-center gap-2 text-foreground">
                <span className="w-4 h-4 rounded-full border-2 border-primary border-t-transparent animate-spin"></span>
                <span>Processing...</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-0.5 h-4 bg-border ml-2"></span>
              </div>
              <div className="flex items-center gap-2 text-green-600 dark:text-green-400 font-bold">
                <span className="w-4 h-4 rounded-full bg-green-600 dark:bg-green-400 text-white flex items-center justify-center text-[10px]">
                  ✓
                </span>
                <span>Completed</span>
              </div>
            </div>
          </div>
        </div>

        <div className="order-1 md:order-2 flex flex-col gap-6">
          <ComplexButtonDemo />

          <div className="text-sm text-muted-foreground p-4 bg-muted/20 rounded-lg italic">
            &quot;Provide reassurance, clarity, and control by explaining what
            is happening at each stage.&quot;
          </div>
        </div>
      </div>
    </div>
  );
}
