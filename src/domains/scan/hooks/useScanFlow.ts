import { useCallback, useState, type SetStateAction } from "react";
import { useServerFn } from "@tanstack/react-start";
import type { ScanQuery } from "@eco/core-contracts";
import { useI18n } from "@/lib/i18n/useI18n";
import { searchScanPlaces } from "../api/scan-places.functions";
import type { ScanHistoryEntry } from "../services/scan-history.service";
import type { ScanPublicPlaceSuggestion } from "../model/scan-public-place";
import { getScanStatus } from "../utils/scanStatus";
import { useScan } from "./useScan";
import { useScanLocation } from "./useScanLocation";
import { useScanPreferences } from "./useScanPreferences";

const SCAN_LIMIT = 20;
export type ScanPreparationStage = "need" | "confirmation" | "criteria" | "final";

export function useScanFlow() {
  const scan = useScan();
  const searchPlaces = useServerFn(searchScanPlaces);
  const { locale } = useI18n();
  const location = useScanLocation();
  const preferences = useScanPreferences();
  const {
    clearResults,
    execute,
    busy,
    failed,
    rows,
    assessments,
    history,
    isHistoryMember,
    clearHistory,
    deleteHistoryEntry,
  } = scan;
  const { locate, locating, locationError, unsupported, reset: resetLocation } = location;
  const { radiusKm, setRadiusKm, availableRadii } = preferences;
  const [started, setStarted] = useState(false);
  const [needText, setNeedText] = useState("");
  const [stage, setStage] = useState<ScanPreparationStage>("need");

  const updateNeedText = useCallback(
    (value: SetStateAction<string>) => {
      setNeedText((current) => (typeof value === "function" ? value(current) : value));
      setStage("need");
      setStarted(false);
      clearResults();
    },
    [clearResults],
  );

  const updateRadiusKm = useCallback(
    (radius: typeof radiusKm) => {
      setRadiusKm(radius);
      setStarted(false);
      clearResults();
    },
    [setRadiusKm, clearResults],
  );

  const confirmNeed = useCallback(() => {
    if (needText.trim()) setStage("confirmation");
  }, [needText]);

  const confirmInterpretation = useCallback(() => setStage("criteria"), []);
  const confirmCriteria = useCallback(() => setStage("final"), []);
  const backToNeed = useCallback(() => setStage("need"), []);
  const backToCriteria = useCallback(() => setStage("criteria"), []);

  const status = getScanStatus({
    started,
    locating,
    busy,
    failed,
    unsupported,
    locationError,
    resultCount: rows.length,
  });

  const startFromManualPlace = useCallback(
    (place: ScanPublicPlaceSuggestion) => {
      if (stage !== "final" || !needText.trim() || busy || locating) return;
      resetLocation();
      setStarted(true);
      void execute(
        {
          text: needText.trim(),
          category: null,
          latitude: place.latitude,
          longitude: place.longitude,
          radiusKm,
          limit: SCAN_LIMIT,
        },
        {
          location: "manual_place",
          place: { id: place.id, name: place.name, address: place.address },
        },
      );
    },
    [stage, needText, busy, locating, execute, radiusKm, resetLocation],
  );

  const replayHistoryEntry = useCallback(
    async (entry: ScanHistoryEntry) => {
      if (busy || locating) return;
      clearResults();
      const replayRadius = availableRadii.find((radius) => radius === entry.radiusKm);
      if (!replayRadius) {
        setStarted(false);
        return;
      }
      setNeedText(entry.queryText);
      setRadiusKm(replayRadius);
      setStage("final");
      setStarted(true);

      if (entry.locationMode === "gps") {
        const coordinates = await locate();
        if (!coordinates) {
          setStarted(false);
          return;
        }
        await execute({
          text: entry.queryText,
          category: entry.category as ScanQuery["category"],
          ...coordinates,
          radiusKm: replayRadius,
          limit: SCAN_LIMIT,
        });
        return;
      }

      if (!entry.placeId || !entry.placeAddress) {
        setStarted(false);
        return;
      }

      try {
        const primaryQuery = (entry.placeName ?? entry.placeAddress).slice(0, 100);
        let places = await searchPlaces({ data: { query: primaryQuery, locale } });
        let place = places.find((candidate) => candidate.id === entry.placeId);

        if (!place && primaryQuery !== entry.placeAddress) {
          places = await searchPlaces({
            data: { query: entry.placeAddress.slice(0, 100), locale },
          });
          place = places.find((candidate) => candidate.id === entry.placeId);
        }

        if (!place) {
          setStarted(false);
          return;
        }

        resetLocation();
        await execute(
          {
            text: entry.queryText,
            category: entry.category as ScanQuery["category"],
            latitude: place.latitude,
            longitude: place.longitude,
            radiusKm: replayRadius,
            limit: SCAN_LIMIT,
          },
          {
            location: "manual_place",
            place: { id: place.id, name: place.name, address: place.address },
          },
        );
      } catch {
        setStarted(false);
      }
    },
    [
      busy,
      locating,
      clearResults,
      setRadiusKm,
      availableRadii,
      locate,
      execute,
      searchPlaces,
      locale,
      resetLocation,
    ],
  );

  const start = useCallback(() => {
    if (stage !== "final" || !needText.trim() || busy || locating) return;
    setStarted(true);
    void locate().then((coordinates) => {
      if (!coordinates) return;
      void execute({
        text: needText.trim(),
        category: null,
        ...coordinates,
        radiusKm,
        limit: SCAN_LIMIT,
      });
    });
  }, [stage, needText, busy, locating, locate, execute, radiusKm]);

  return {
    rows,
    assessments,
    busy,
    history,
    isHistoryMember,
    clearHistory,
    deleteHistoryEntry,
    replayHistoryEntry,
    locating,
    locationError,
    unsupported,
    radiusKm,
    setRadiusKm: updateRadiusKm,
    availableRadii,
    needText,
    setNeedText: updateNeedText,
    stage,
    confirmNeed,
    confirmInterpretation,
    confirmCriteria,
    backToNeed,
    backToCriteria,
    status,
    start,
    startFromManualPlace,
  };
}
