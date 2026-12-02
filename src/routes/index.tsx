import { createFileRoute, redirect } from "@tanstack/react-router";
import { StartPage } from "@/features/start/StartPage";
import { homeOfCurrentUser } from "@/lib/guards";

export const Route = createFileRoute("/")({
  beforeLoad: () => {
    const home = homeOfCurrentUser();
    if (home) throw redirect(home);
  },
  component: StartPage,
});
