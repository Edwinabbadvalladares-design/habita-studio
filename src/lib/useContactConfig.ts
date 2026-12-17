"use client";

import { useEffect, useState } from "react";
import {
  CONFIG_UPDATED_EVENT,
  ContactConfig,
  DEFAULT_CONTACT_CONFIG,
  loadContactConfig,
} from "@/lib/config";

export function useContactConfig(): ContactConfig {
  const [config, setConfig] = useState<ContactConfig>(DEFAULT_CONTACT_CONFIG);

  useEffect(() => {
    setConfig(loadContactConfig());
    const sync = () => setConfig(loadContactConfig());
    window.addEventListener(CONFIG_UPDATED_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(CONFIG_UPDATED_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  return config;
}
