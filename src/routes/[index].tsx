import { createFileRoute, redirect } from "@tanstack/react-router";

// Escaping the filename preserves the literal /index URL instead of declaring /.
export const Route = createFileRoute("/index")({
  beforeLoad: () => {
    throw redirect({ to: "/", statusCode: 301, replace: true });
  },
});
