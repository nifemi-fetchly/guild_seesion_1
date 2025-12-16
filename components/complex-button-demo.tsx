"use client";

import { useState, useEffect } from "react";
import { Check, UploadCloud, Cpu, FileCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";

type ButtonState =
  | "idle"
  | "uploading"
  | "processing"
  | "finalizing"
  | "completed";

export function ComplexButtonDemo() {
  const [status, setStatus] = useState<ButtonState>("idle");
  const [progress, setProgress] = useState(0);
  const [fileName, setFileName] = useState("");

  const handleStart = () => {
    if (!fileName) {
      alert("Please enter a file name first"); // Simple validation
      return;
    }

    setStatus("uploading");
    setProgress(0);
  };

  // State machine simulation
  useEffect(() => {
    let timer: NodeJS.Timeout;

    if (status === "uploading") {
      // Simulate upload progress
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setStatus("processing");
            return 100;
          }
          return prev + 10;
        });
      }, 200);
      return () => clearInterval(interval);
    } else if (status === "processing") {
      // Simulate backend processing

      timer = setTimeout(() => {
        setStatus("finalizing");
      }, 2000);
    } else if (status === "finalizing") {
      // Final wrap up
      timer = setTimeout(() => {
        setStatus("completed");
      }, 1000);
    } else if (status === "completed") {
      // Reset after success
      timer = setTimeout(() => {
        setStatus("idle");
        setProgress(0);
        setFileName(""); // Clear form
      }, 3000);
    }

    return () => clearTimeout(timer);
  }, [status]);

  const isLocked = status !== "idle" && status !== "completed";

  return (
    <div className="flex flex-col p-12 border rounded-xl bg-card shadow-sm w-full max-w-md mx-auto">
      <div className="mb-8">
        <h3 className="text-xl font-bold mb-2">Import Data</h3>
        <p className="text-sm text-muted-foreground">
          Upload a CSV file to process your monthly report.
        </p>
      </div>

      <div className="space-y-6">
        {/* Form Input */}
        <div className="space-y-2">
          <label htmlFor="filename" className="text-sm font-medium">
            File Name
          </label>
          <input
            id="filename"
            type="text"
            value={fileName}
            onChange={(e) => setFileName(e.target.value)}
            disabled={isLocked}
            placeholder="report-2023.csv"
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          />
          {isLocked && (
            <p className="text-xs text-muted-foreground animate-pulse">
              Input locked during {status}...
            </p>
          )}
        </div>

        {/* Status Indicator */}
        <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
          <div
            className="h-full bg-primary transition-all duration-300"
            style={{
              width:
                status === "uploading"
                  ? `${progress}%`
                  : status === "processing"
                  ? "60%"
                  : status === "finalizing"
                  ? "90%"
                  : status === "completed"
                  ? "100%"
                  : "0%",
            }}
          />
        </div>

        {/* Action Button */}
        <Button
          onClick={handleStart}
          disabled={isLocked}
          className={cn(
            "w-full transition-all duration-500",
            status === "completed"
              ? "bg-green-600 hover:bg-green-700 text-white"
              : ""
          )}
          size="lg"
        >
          {status === "idle" && (
            <>
              <UploadCloud className="mr-2 size-4" />
              <span>Start Upload</span>
            </>
          )}

          {status === "uploading" && (
            <>
              <Spinner className="mr-2" />
              <span>Uploading ({progress}%)</span>
            </>
          )}

          {status === "processing" && (
            <>
              <Cpu className="mr-2 size-4 animate-pulse" />
              <span>Processing Data...</span>
            </>
          )}

          {status === "finalizing" && (
            <>
              <Spinner className="mr-2" />
              <span>Finalizing...</span>
            </>
          )}

          {status === "completed" && (
            <>
              <Check className="mr-2 size-4" />
              <span>Import Complete!</span>
            </>
          )}
        </Button>
      </div>

      {/* State Debugger */}
      <div className="mt-8 border-t pt-4">
        <h4 className="text-xs font-semibold uppercase text-muted-foreground mb-2">
          Process Stages
        </h4>
        <div className="flex justify-between items-center text-xs">
          <div
            className={cn(
              "flex flex-col items-center gap-1",
              status === "uploading" && "text-primary font-bold",
              (status === "processing" ||
                status === "finalizing" ||
                status === "completed") &&
                "text-green-600"
            )}
          >
            <UploadCloud className="size-4" />
            <span>Upload</span>
          </div>
          <div className="h-px w-8 bg-border" />
          <div
            className={cn(
              "flex flex-col items-center gap-1",
              status === "processing" && "text-primary font-bold",
              (status === "finalizing" || status === "completed") &&
                "text-green-600"
            )}
          >
            <Cpu className="size-4" />
            <span>Process</span>
          </div>
          <div className="h-px w-8 bg-border" />
          <div
            className={cn(
              "flex flex-col items-center gap-1",
              status === "finalizing" && "text-primary font-bold",
              status === "completed" && "text-green-600"
            )}
          >
            <FileCheck className="size-4" />
            <span>Finish</span>
          </div>
        </div>
      </div>
    </div>
  );
}
