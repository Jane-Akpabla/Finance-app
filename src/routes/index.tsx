import { createFileRoute } from "@tanstack/react-router";
import aureumHtml from "../aureum.html?raw";

export const Route = createFileRoute("/")({
  server: {
    handlers: {
      GET: () => {
        const html = aureumHtml
          .replaceAll("__SUPABASE_URL__", process.env.SUPABASE_URL ?? "")
          .replaceAll("__SUPABASE_PUBLISHABLE_KEY__", process.env.SUPABASE_PUBLISHABLE_KEY ?? "");
        return new Response(html, {
          headers: { "Content-Type": "text/html; charset=utf-8" },
        });
      },
    },
  },
});
