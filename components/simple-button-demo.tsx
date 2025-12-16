"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

type ButtonState = "idle" | "loading" | "success";

export function SimpleButtonDemo() {
  const [status, setStatus] = useState<ButtonState>("idle");

  const handleClick = () => {
    // 1. Set to loading state
    setStatus("loading");

    // 2. Simulate API call
    setTimeout(() => {
      // 3. Set to success state
      setStatus("success");

      // 4. Reset to idle after a delay
      setTimeout(() => {
        setStatus("idle");
      }, 2000);
    }, 1500);
  };

  return (
    <div className="flex flex-col items-center justify-center p-12 border rounded-xl bg-card shadow-sm w-full max-w-md mx-auto">
      <div className="mb-8 text-center">
        <h3 className="text-lg font-medium mb-2">Try it out</h3>
        <p className="text-sm text-muted-foreground">
          Click the button to see the state transitions.
        </p>
      </div>

      <div className="flex items-center gap-4">
        <Button
          onClick={handleClick}
          disabled={status === "loading" || status === "success"}
          className="min-w-[140px] transition-all duration-200"
          size="lg"
        >
          {status === "idle" && <span>Submit Order</span>}

          {status === "loading" && (
            <>
              <Spinner className="mr-2" />
              <span>Loading...</span>
            </>
          )}

          {status === "success" && (
            <>
              <Check className="mr-2 size-4" />
              <span>Done!</span>
            </>
          )}
        </Button>
      </div>

      <div className="mt-8 w-full bg-muted/50 p-4 rounded-lg text-xs font-mono">
        <div className="flex justify-between mb-1">
          <span className="text-muted-foreground">Current State:</span>
          <span
            className={`font-bold ${
              status === "idle"
                ? "text-blue-500"
                : status === "loading"
                ? "text-yellow-500"
                : "text-green-500"
            }`}
          >
            {status.toUpperCase()}
          </span>
        </div>
      </div>
    </div>
  );
}
