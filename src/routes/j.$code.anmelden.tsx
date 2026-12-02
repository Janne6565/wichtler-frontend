import { createFileRoute } from "@tanstack/react-router";
import { LoginPage } from "@/features/login/LoginPage";

export const Route = createFileRoute("/j/$code/anmelden")({
  component: function LoginRoute() {
    const { code } = Route.useParams();
    return <LoginPage code={code.toLowerCase()} />;
  },
});
