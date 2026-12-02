'use client';

import { useEffect } from 'react';
import { NETRANEXT_CONFIG } from '../config';
import { initSite } from './initSite';

let started = false;

export default function SiteScript() {
  useEffect(() => {
    // Markup is static, so the behaviour only needs to be attached once
    // (also guards against React strict-mode double effects in dev).
    if (started) return;
    started = true;
    window.NETRANEXT_CONFIG = NETRANEXT_CONFIG;
    initSite(NETRANEXT_CONFIG);
  }, []);
  return null;
}
