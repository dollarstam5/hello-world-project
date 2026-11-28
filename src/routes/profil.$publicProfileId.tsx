import { createFileRoute } from "@tanstack/react-router";
import { PublicProfilePage } from "@/modules/profile";

function PublicProfileRoute() {
  const { publicProfileId } = Route.useParams();
  return <PublicProfilePage publicProfileId={publicProfileId} />;
}

export const Route = createFileRoute("/profil/$publicProfileId")({
  head: () => ({ meta: [{ title: "Profil public — Vitalis" }] }),
  component: PublicProfileRoute,
});
