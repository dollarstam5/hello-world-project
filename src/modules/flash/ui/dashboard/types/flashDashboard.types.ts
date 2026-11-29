import type { FlashRecord } from "@eco/core-contracts";
import type { MessageKey } from "@/platform/internationalization/messages";

export type FlashTimelineGroupKey =
  "today" | "yesterday" | "twoDays" | "week" | "lastWeek" | "older";

export type FlashTimelineGroup = {
  key: FlashTimelineGroupKey;
  label: MessageKey;
  items: FlashRecord[];
};
