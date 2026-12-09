import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";

const read = (path: string) => readFileSync(path, "utf8");

describe("dedicated Scan vision page", () => {
  const route = read("src/routes/scan.vision.tsx");
  const page = read("src/domains/scan/ui/ScanVisionPage.tsx");

  it("exposes a dedicated Scan route with page-specific metadata", () => {
    expect(route).toContain('createFileRoute("/scan/vision")');
    expect(route).toContain("Vision Scan — Vitalis");
    expect(route).toContain("@/domains/scan/ui/ScanVisionPage");
  });

  it("keeps the page scoped to Scan and provides a return path to the Scan experience", () => {
    expect(page).toContain('to="/scan"');
    expect(page).toContain("scan.vision.page.scope");
    expect(page).toContain("scan.detail.title");
    expect(page).not.toContain('to="/flash"');
    expect(page).not.toContain('to="/radar"');
  });

  it("defines a stable section index and matching section anchors", () => {
    const sectionIds = [
      "what",
      "needs",
      "flow",
      "interpretation",
      "area",
      "sources",
      "qualification",
      "read",
      "alternatives",
      "limits",
      "privacy",
      "roadmap",
      "examples",
      "engines",
    ];
    for (const id of sectionIds) {
      expect(page).toContain(`id: "${id}"`);
      expect(page).toContain("id={`scan-detail-${id}`}");
    }
    expect(page).toContain('id="scan-detail-navigation"');
    expect(page).toContain("scan.detail.backToIndex");
  });

  it("provides direct section links and a return-to-index link for each detail section", () => {
    expect(page).toContain("href={`#scan-detail-${id}`}");
    expect(page).toContain("id={`scan-detail-${id}`}");
    expect(page).toContain('href="#scan-detail-navigation"');
    expect(page).toContain("scroll-mt-6");
  });
});
