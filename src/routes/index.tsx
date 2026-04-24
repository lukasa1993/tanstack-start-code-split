import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({ component: App });

function App() {
  return (
    <main className="page-wrap px-4 pb-8 pt-14 min-h-200">
      <h1>Should we have zod loaded here?</h1>
    </main>
  );
}
