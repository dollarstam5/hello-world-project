import { useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import type { ScanResult } from "@eco/core-contracts";
import { discoverRadarPublicFlashes } from "../api/radar-discover.functions";
import { matchRadarPublicFlashResults } from "../model/radar-public-flash-matcher";
import { RadarMatchesPanel } from "./RadarMatchesPanel";
import { Pencil, X } from "lucide-react";
import type { RadarRadiusKm, RadarRecord } from "@eco/core-contracts";
import type { MessageKey } from "@/platform/internationalization/messages";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Indicator } from "@/components/app/Indicator";
import { RadarDraftForm } from "./RadarDraftForm";
import { Surface } from "@/components/app/Surface";
import { useAuth } from "@/domains/auth/model/useAuth";
import { useI18n } from "@/lib/i18n/useI18n";
import { formatCommunicationMessage } from "@/features/communication/model/format";
import { useCommunicationRuntime } from "@/features/communication/CommunicationRuntimeProvider";
import { publishRadarCommunicationEvent } from "../communication-events";
import { statusKeys, statusTones } from "./radar-presentation";
import { cancelRadar, createRadarDraft, editRadarDraft, useMyRadars } from "../data";

const DAY_MS = 24 * 60 * 60 * 1000;
const RADII: RadarRadiusKm[] = [1, 3, 5, 10, 25, 50];
const DURATIONS = [3, 7, 14, 30, 60, 90] as const;

/**
 * Radar V1: save and manage private search intentions offline-first.
 * Automatic matching and alerts stay explicitly unavailable until their engine
 * and scheduled processing are connected.
 */
export function RadarManagement() {
  const { t, locale } = useI18n();
  const communication = useCommunicationRuntime();
  const { user, loading: authLoading } = useAuth();
  const userId = user?.id ?? null;
  const [query, setQuery] = useState("");
  const [areaLabel, setAreaLabel] = useState("");
  const [radiusKm, setRadiusKm] = useState<RadarRadiusKm>(5);
  const [durationDays, setDurationDays] = useState<(typeof DURATIONS)[number]>(7);
  const [busy, setBusy] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [actionError, setActionError] = useState(false);
  const [actionNotice, setActionNotice] = useState<
    "radar.manage.saved" | "radar.manage.updated" | "radar.manage.cancelled" | null
  >(null);
  const [pendingCancel, setPendingCancel] = useState<RadarRecord | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const discover = useServerFn(discoverRadarPublicFlashes);
  const [discoveringId, setDiscoveringId] = useState<string | null>(null);
  const [discoveryErrorId, setDiscoveryErrorId] = useState<string | null>(null);
  const [discoveryResults, setDiscoveryResults] = useState<\n    Record<string, ReturnType<typeof matchRadarPublicFlashResults>>\n  >({});
  const [discoveryRows, setDiscoveryRows] = useState<Record<string, ScanResult[]>>({});
  const records = useMyRadars(authLoading ? undefined : userId);

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = query.trim();
    const area = areaLabel.trim();
    if (text.length < 3) return;

    setBusy(true);
    setActionError(false);
    setActionNotice(null);
    const startsAt = Date.now();

    try {
      const input = {
        title: text.length > 160 ? text.slice(0, 157) + "…" : text,
        query: text,
        category: null,
        areaLabel: area.length >= 2 ? area : null,
        radiusKm,
        startsAt,
        expiresAt: startsAt + durationDays * DAY_MS,
      };
      if (editingId) {
        const updated = await editRadarDraft(editingId, input);
        publishRadarCommunicationEvent(communication, updated, "updated");
        setActionNotice("radar.manage.updated");
      } else {
        const saved = await createRadarDraft(input);
        publishRadarCommunicationEvent(communication, saved, "saved");
        setActionNotice("radar.manage.saved");
      }
      setEditingId(null);
      setQuery("");
      setAreaLabel("");
    } catch {
      setActionError(true);
    } finally {
      setBusy(false);
    }
  }

  async function runPublicDiscovery(record: RadarRecord) {
    if (discoveringId) return;
    setDiscoveringId(record.id);
    setDiscoveryErrorId(null);
    try {
      if (
        typeof navigator === "undefined" ||
        !navigator.geolocation?.getCurrentPosition
      ) {
        throw new Error("geolocation-unsupported");
      }
      const position = await new Promise<GeolocationPosition>((resolve, reject) =>
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          enableHighAccuracy: false,
          timeout: 8000,
        }),
      );
      const rows = await discover({
        data: {
          text: record.query.slice(0, 160),
          category: record.category,
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          radiusKm: record.radiusKm,
        },
      });
      setDiscoveryRows((current) => ({ ...current, [record.id]: rows }));
      setDiscoveryResults((current) => ({
        ...current,
        [record.id]: matchRadarPublicFlashResults(record, rows, Date.now()),
      }));
    } catch {
      setDiscoveryErrorId(record.id);
    } finally {
      setDiscoveringId(null);
    }
  }
                  {record.status === "active" || record.status === "watching" ? (
                    <div className="mt-3 stack-2">
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        disabled={discoveringId !== null}
                        onClick={() => void runPublicDiscovery(record)}
                      >
                        {discoveringId === record.id
                          ? t("radar.discover.loading")
                          : t("radar.discover.action")}
                      </Button>
                      <p className="text-xs text-muted-foreground">
                        {t("radar.discover.privacy")}
                      </p>
                      {discoveryErrorId === record.id ? (
                        <p role="alert" className="text-sm text-destructive">
                          {t("radar.discover.error")}
                        </p>
                      ) : null}
                      {discoveryRows[record.id] ? (
                        <RadarMatchesPanel
                          matches={discoveryResults[record.id] ?? []}
                          loading={discoveringId === record.id}
                          error={discoveryErrorId === record.id}
                        />
                      ) : null}
                    </div>
                  ) : null}

