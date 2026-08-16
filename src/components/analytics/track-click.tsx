"use client";

import { cloneElement, type MouseEvent, type ReactElement } from "react";
import { trackEvent, type AnalyticsEvent } from "@/lib/analytics";

type TrackClickProps = {
  event: AnalyticsEvent;
  params?: Record<string, string>;
  children: ReactElement<{ onClick?: (event: MouseEvent) => void }>;
};

export function TrackClick({ event, params, children }: TrackClickProps) {
  return cloneElement(children, {
    onClick: (clickEvent: MouseEvent) => {
      trackEvent(event, params);
      children.props.onClick?.(clickEvent);
    },
  });
}
