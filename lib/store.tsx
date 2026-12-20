"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import type { AttrKey } from "./attributes.ts";
import type { Garment, Look } from "./data.ts";

export type Status = "saved" | "planned" | "reworn" | "repaired" | "collected" | "handed";
export type Entry = {
  id: string; kind: "outfit" | "repair" | "recycle"; garment: Garment; look?: Look;
  status: Status; request?: string; createdAt: number; asked?: boolean;
};
export type Reform = { cut: number; text: string; targetCm?: number };
type State = {
  look?: Look; picked: AttrKey[]; garment?: Garment; kneeCm?: number; aiConsent?: boolean; reform?: Reform; entries: Entry[];
};
const EMPTY: State = { picked: [], entries: [] };

const DB = "tailor";
function db(): Promise<IDBDatabase> {
  return new Promise((ok, no) => {
    const r = indexedDB.open(DB, 1);
    r.onupgradeneeded = () => r.result.createObjectStore("kv");
    r.onsuccess = () => ok(r.result);
    r.onerror = () => no(r.error);
  });
}
async function read(): Promise<State | undefined> {
  const d = await db();
  return new Promise((ok, no) => {
    const r = d.transaction("kv").objectStore("kv").get("state");
    r.onsuccess = () => ok(r.result);
    r.onerror = () => no(r.error);
  });
}
async function write(s: State) {
  const d = await db();
  return new Promise<void>((ok, no) => {
    const t = d.transaction("kv", "readwrite");
    t.objectStore("kv").put(s, "state");
    t.oncomplete = () => ok();
    t.onerror = () => no(t.error);
  });
}

type Store = State & {
  ready: boolean; saveFailed: boolean;
  set: (patch: Partial<State>) => void;
  add: (e: Omit<Entry, "id" | "createdAt">) => void;
  update: (id: string, patch: Partial<Entry>) => void;
  clear: () => void;
};
const Ctx = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<State>(EMPTY);
  const [ready, setReady] = useState(false);
  const [saveFailed, setFailed] = useState(false);
  const loaded = useRef(false);

  useEffect(() => {
    read().then((s) => s && setState({ ...EMPTY, ...s })).catch(() => setFailed(true))
      .finally(() => { loaded.current = true; setReady(true); });
  }, []);
  useEffect(() => {
    if (loaded.current) write(state).then(() => setFailed(false)).catch(() => setFailed(true));
  }, [state]);

  const set = useCallback((patch: Partial<State>) => setState((s) => ({ ...s, ...patch })), []);
  const add = useCallback((e: Omit<Entry, "id" | "createdAt">) =>
    setState((s) => ({ ...s, entries: [{ ...e, id: crypto.randomUUID(), createdAt: Date.now() }, ...s.entries] })), []);
  const update = useCallback((id: string, patch: Partial<Entry>) =>
    setState((s) => ({ ...s, entries: s.entries.map((e) => (e.id === id ? { ...e, ...patch } : e)) })), []);
  const clear = useCallback(() => setState(EMPTY), []);

  const value = useMemo(() => ({ ...state, ready, saveFailed, set, add, update, clear }), [state, ready, saveFailed, set, add, update, clear]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
export function useStore() {
  const s = useContext(Ctx);
  if (!s) throw new Error("StoreProvider is missing");
  return s;
}
