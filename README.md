# Guild Session #1: Two-In-One Developer Best Practices

This project serves as the demo repository for the first internal guild session, focusing on **Frontend State Management** and **Pull Request Excellence**.

## Features

### 1. Simple Button States (`/simple`)

Demonstrates the binary nature of short-lived actions (e.g., "Save", "Delete").

- **States:** `Idle` → `Loading` → `Success`/`Error`
- **Key Concepts:** Immediate feedback, double-submission prevention.

### 2. Complex Button States (`/complex`)

Demonstrates how to handle long-running, multi-stage processes (e.g., file uploads, data processing).

- **States:** `Starting` → `Uploading` → `Processing` → `Completed`
- **Key Concepts:** Context-aware labeling, UI locking, progress indication.

## Tech Stack

- **Framework:** Next.js 15
- **Styling:** Tailwind CSS
- **Components:** shadcn/ui

## Screenshots

![guild session 1](readme_images/guild_session_1.png)
![simple](readme_images/simple.png)
![complex](readme_images/complex.png)

## Getting Started

First, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.
