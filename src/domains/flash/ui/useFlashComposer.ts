import { useEffect, useMemo, useRef, useState } from "react";
import type {
  FlashCategory,
  FlashKind,
  FlashScope,
  FlashTimeSlot,
  FlashUrgency,
  QuantityDimension,
  CapabilityAttribute,
  UserId,
} from "@eco/core-contracts";
import { parseFlashIntent } from "@eco/core-logic";

export const FLASH_QUANTITY_UNITS: Readonly<Record<QuantityDimension, readonly string[]>> = {
  count: ["item", "unit", "person", "piece", "box", "carton"],
  mass: ["g", "kg"],
  volume: ["ml", "l"],
  length: ["mm", "cm", "m", "km"],
  duration: ["second", "minute", "hour", "day"],
};
import { reverseGeocodeFlashLocation } from "../api/flash-geocoding.functions";
import { createFlash } from "../data";
import { useCommunicationRuntime } from "@/features/communication/CommunicationRuntimeProvider";
import { publishFlashCommunicationEvent } from "../communication-events";
import type { SpeechRecognitionLike, ComposerOptions } from "./flash-composer-helpers";
import { CATEGORIES, TIME_SLOTS, expiryFor, getSpeechConstructor } from "./flash-composer-helpers";

export function useFlashComposer({ user, locale, t, onSaved }: ComposerOptions) {
  const communication = useCommunicationRuntime();
  const [composerOpen, setComposerOpen] = useState(false);
  const [step, setStep] = useState<"write" | "review">("write");
  const [text, setText] = useState("");
  const [kind, setKind] = useState<FlashKind>("need");
  const [category, setCategory] = useState<FlashCategory>("other");
  const [timeSlot, setTimeSlot] = useState<FlashTimeSlot>("today");
  const [scope, setScope] = useState<FlashScope | null>(null);
  const [urgency, setUrgency] = useState<FlashUrgency | null>(null);
  const [declareQuantity, setDeclareQuantity] = useState(false);
  const [quantityDimension, setQuantityDimension] = useState<QuantityDimension>("count");
  const [quantityUnit, setQuantityUnit] = useState("item");
  const [quantitySubject, setQuantitySubject] = useState("");
  const [quantityCapacity, setQuantityCapacity] = useState("1");
  const [recording, setRecording] = useState(false);
  const [voiceMessage, setVoiceMessage] = useState("");
  const [publishing, setPublishing] = useState(false);
  const [publishError, setPublishError] = useState(false);
  const [location, setLocation] = useState<{
    latitude: number;
    longitude: number;
    accuracy: number;
  } | null>(null);
  const [areaLabel, setAreaLabel] = useState("");
  const [locating, setLocating] = useState(false);
  const [locationError, setLocationError] = useState("");
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);

  const parsedIntent = useMemo(
    () => (text.trim().length >= 3 ? parseFlashIntent(text) : null),
    [text],
  );
  const speechSupported = Boolean(getSpeechConstructor());

  useEffect(
    () => () => {
      recognitionRef.current?.stop();
      recognitionRef.current = null;
    },
    [],
  );

  function openComposer() {
    setText("");
    setScope(null);
    setUrgency(null);
    setDeclareQuantity(false);
    setQuantityDimension("count");
    setQuantityUnit("item");
    setQuantitySubject("");
    setQuantityCapacity("1");
    setKind("need");
    setCategory("other");
    setTimeSlot("today");
    setStep("write");
    setVoiceMessage("");
    setPublishError(false);
    setLocation(null);
    setAreaLabel("");
    setLocationError("");
    setComposerOpen(true);
  }

  function closeComposer() {
    recognitionRef.current?.stop();
    recognitionRef.current = null;
    setRecording(false);
    setComposerOpen(false);
  }

  function startVoiceInput() {
    const SpeechRecognition = getSpeechConstructor();
    if (!SpeechRecognition) {
      setVoiceMessage(t("flash.voice.unsupported"));
      return;
    }

    recognitionRef.current?.stop();
    const recognition = new SpeechRecognition();
    recognition.lang = locale === "fr" ? "fr-FR" : "en-US";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.onresult = (event) => {
      const transcript = Array.from(event.results)
        .map((result) => result[0]?.transcript ?? "")
        .filter(Boolean)
        .join(" ");
      if (transcript) {
        setText((current) => (current.trim() ? `${current.trim()} ${transcript}` : transcript));
        setVoiceMessage(t("flash.voice.received"));
      }
    };
    recognition.onerror = (event) => {
      setVoiceMessage(
        event.error === "not-allowed" ? t("flash.voice.permission") : t("flash.voice.error"),
      );
    };
    recognition.onend = () => {
      setRecording(false);
      recognitionRef.current = null;
    };
    recognitionRef.current = recognition;
    setVoiceMessage(t("flash.voice.listening"));
    setRecording(true);
    try {
      recognition.start();
    } catch {
      setRecording(false);
      recognitionRef.current = null;
      setVoiceMessage(t("flash.voice.error"));
    }
  }

  function continueToReview() {
    if (!text.trim()) return;
    if (parsedIntent) {
      setKind(parsedIntent.kind);
      setCategory(parsedIntent.category);
      setTimeSlot(parsedIntent.timeSlot);
    }
    setStep("review");
  }

  async function detectFlashLocation() {
    if (!navigator.geolocation || locating) {
      setLocationError(t("flash.location.unavailable"));
      return;
    }
    setLocating(true);
    setLocationError("");
    try {
      const position = await new Promise<GeolocationPosition>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          enableHighAccuracy: true,
          maximumAge: 0,
          timeout: 12_000,
        });
      });
      const point = {
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
        accuracy: position.coords.accuracy,
      };
      setLocation(point);
      try {
        const place = await reverseGeocodeFlashLocation({
          data: { latitude: point.latitude, longitude: point.longitude, consent: true },
        });
        setAreaLabel(place?.label ?? "");
        if (!place?.label) setLocationError(t("flash.location.manual"));
      } catch {
        setAreaLabel("");
        setLocationError(t("flash.location.manual"));
      }
    } catch (error) {
      const code = (error as GeolocationPositionError)?.code;
      setLocationError(
        code === 1
          ? t("flash.location.permission")
          : code === 3
            ? t("flash.location.timeout")
            : t("flash.location.error"),
      );
      setLocation(null);
    } finally {
      setLocating(false);
    }
  }

  const quantityAmount = Number(quantityCapacity);
  const quantityDeclarationValid =
    !declareQuantity ||
    kind !== "offer" ||
    (quantitySubject.trim().length > 0 &&
      Number.isFinite(quantityAmount) &&
      quantityAmount > 0 &&
      FLASH_QUANTITY_UNITS[quantityDimension].includes(quantityUnit));

  function setQuantityDimensionAndUnit(value: QuantityDimension) {
    setQuantityDimension(value);
    setQuantityUnit(FLASH_QUANTITY_UNITS[value][0]);
  }

  async function saveFlashDraft() {
    if (!user || !text.trim() || !quantityDeclarationValid) return;
    setPublishing(true);
    setPublishError(false);
    try {
      const body = text.trim();
      const savedFlash = await createFlash({
        authorId: user.id as UserId,
        title: body.length > 80 ? `${body.slice(0, 77)}…` : body,
        body,
        kind,
        category,
        timeSlot,
        scope: scope ?? undefined,
        urgency: urgency ?? undefined,
        areaLabel: areaLabel.trim() || undefined,
        capabilities:
          kind === "offer" && declareQuantity
            ? ([
                {
                  kind: "quantity",
                  key: "quantity",
                  dimension: quantityDimension,
                  unit: quantityUnit,
                  subject: quantitySubject.trim(),
                  capacity: quantityAmount,
                  priority: "required",
                  confidence: "explicit",
                  source: "flash_author",
                },
              ] satisfies CapabilityAttribute[])
            : undefined,
        expiresAt: expiryFor(timeSlot),
      });
      publishFlashCommunicationEvent(communication, savedFlash, "draft-saved");
      closeComposer();
      onSaved();
    } catch {
      setPublishError(true);
    } finally {
      setPublishing(false);
    }
  }

  return {
    composerOpen,
    setComposerOpen,
    step,
    setStep,
    text,
    setText,
    kind,
    setKind,
    category,
    setCategory,
    timeSlot,
    setTimeSlot,
    scope,
    setScope,
    urgency,
    setUrgency,
    declareQuantity,
    setDeclareQuantity,
    quantityDimension,
    setQuantityDimension: setQuantityDimensionAndUnit,
    quantityUnit,
    setQuantityUnit,
    quantitySubject,
    setQuantitySubject,
    quantityCapacity,
    setQuantityCapacity,
    quantityUnits: FLASH_QUANTITY_UNITS,
    quantityDeclarationValid,
    recording,
    setRecording,
    voiceMessage,
    setVoiceMessage,
    publishing,
    publishError,
    setPublishError,
    location,
    setLocation,
    areaLabel,
    setAreaLabel,
    locating,
    locationError,
    setLocationError,
    parsedIntent,
    speechSupported,
    recognitionRef,
    openComposer,
    closeComposer,
    startVoiceInput,
    continueToReview,
    detectFlashLocation,
    saveFlashDraft,
    categories: CATEGORIES,
    timeSlots: TIME_SLOTS,
  };
}
