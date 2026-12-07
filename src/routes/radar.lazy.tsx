import { createLazyFileRoute } from "@tanstack/react-router";
import { MapPin } from "lucide-react";
import { SectionFoundation } from "@/components/experience/SectionFoundation";
import { RadarManagement } from "@/domains/radar/ui/RadarManagement";

export const Route = createLazyFileRoute("/radar")({
  component: RadarRoute,
});

function RadarRoute() {
  return (
    <SectionFoundation
      eyebrowKey="page.radar.eyebrow"
      titleKey="page.radar.title"
      descKey="page.radar.desc"
      tone="info"
      icon={MapPin}
      sections={[
        {
          key: "management",
          titleKey: "radar.section.management",
          perf: "short",
          render: () => <RadarManagement />,
        },
      ]}
    />
  );
}
