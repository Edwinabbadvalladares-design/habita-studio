export type ClientStatus = "cotizacion" | "en_proceso" | "completado";

export interface ReferenceImage {
  id: string;
  dataUrl: string;
  caption: string;
  addedAt: string;
}

export interface ClientRecord {
  id: string;
  name: string;
  phone: string;
  address: string;
  services: string[];
  areaM2: string;
  status: ClientStatus;
  notes: string;
  source: "web_quote" | "manual";
  images: ReferenceImage[];
  createdAt: string;
  updatedAt: string;
}

export const STATUS_META: Record<
  ClientStatus,
  { label: string; bg: string; text: string; dot: string }
> = {
  cotizacion: {
    label: "Cotización",
    bg: "bg-amber-50 border-amber-200",
    text: "text-amber-800",
    dot: "bg-amber-500",
  },
  en_proceso: {
    label: "En Proceso",
    bg: "bg-sky-50 border-sky-200",
    text: "text-sky-800",
    dot: "bg-sky-500",
  },
  completado: {
    label: "Completado",
    bg: "bg-emerald-50 border-emerald-200",
    text: "text-emerald-800",
    dot: "bg-emerald-500",
  },
};

const DB_NAME = "habita_studio_db";
const DB_VERSION = 1;
const STORE_NAME = "clients";
const SEED_FLAG = "habita_studio_seeded_v1";

const SEED_CLIENTS: ClientRecord[] = [
  {
    id: "cli-seed-andrea",
    name: "Andrea Morales",
    phone: "+503 7845-2190",
    address: "Col. Escalón, 89 Av. Norte #412, San Salvador",
    services: ["Pisos Vinílicos y Revestimientos", "Tablaroca, Cielo Falso y Paneles WPC"],
    areaM2: "85",
    status: "en_proceso",
    notes: "Cambio de piso cerámico antiguo por piso vinílico SPC roble natural en sala-comedor y pared de TV con panel WPC.",
    source: "web_quote",
    images: [
      {
        id: "img-seed-1",
        dataUrl: "/images/pisos.jpg",
        caption: "Referencia de tono roble natural para sala principal",
        addedAt: "2026-12-10T15:30:00.000Z",
      },
      {
        id: "img-seed-2",
        dataUrl: "/images/wpc-cielo.jpg",
        caption: "Diseño de muro WPC y cajillo LED solicitado",
        addedAt: "2026-12-10T15:32:00.000Z",
      },
    ],
    createdAt: "2026-12-10T15:30:00.000Z",
    updatedAt: "2026-12-14T18:00:00.000Z",
  },
  {
    id: "cli-seed-roberto",
    name: "Roberto Castillo",
    phone: "+503 7612-8834",
    address: "Residencial Cumbres de Cuscatlán, Pasaje 4 #18, Antiguo Cuscatlán",
    services: ["Pérgolas, Terrazas y Decks", "Diseño de Jardines, Grama y Follaje Sintético"],
    areaM2: "42",
    status: "cotizacion",
    notes: "Interesado en pérgola metálica con madera y policarbonato para terraza trasera más grama sintética en patio lateral.",
    source: "web_quote",
    images: [
      {
        id: "img-seed-3",
        dataUrl: "/images/pergola.jpg",
        caption: "Referencia de pérgola con estructura negra y deck",
        addedAt: "2026-12-15T10:15:00.000Z",
      },
      {
        id: "img-seed-4",
        dataUrl: "/images/jardin.jpg",
        caption: "Estilo deseado para caminería y grama sintética",
        addedAt: "2026-12-15T10:16:00.000Z",
      },
    ],
    createdAt: "2026-12-15T10:15:00.000Z",
    updatedAt: "2026-12-15T10:15:00.000Z",
  },
  {
    id: "cli-seed-sofia",
    name: "Sofía Henríquez",
    phone: "+503 7920-4415",
    address: "Residencial Las Piletas, Senda 2 #7, Santa Tecla",
    services: ["Remodelaciones en General"],
    areaM2: "60",
    status: "completado",
    notes: "Remodelación integral de cocina con isla de cuarzo blanco y baño principal en porcelanato travertino. Entregado a satisfacción.",
    source: "manual",
    images: [
      {
        id: "img-seed-5",
        dataUrl: "/images/remodelacion.jpg",
        caption: "Resultado final cocina con isla de cuarzo",
        addedAt: "2026-12-02T17:40:00.000Z",
      },
      {
        id: "img-seed-6",
        dataUrl: "/images/bano.jpg",
        caption: "Baño principal terminado con mueble flotante",
        addedAt: "2026-12-02T17:42:00.000Z",
      },
    ],
    createdAt: "2026-11-28T14:00:00.000Z",
    updatedAt: "2026-12-08T19:00:00.000Z",
  },
];

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === "undefined" || !("indexedDB" in window)) {
      reject(new Error("IndexedDB no está disponible en este navegador."));
      return;
    }
    const req = window.indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: "id" });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error ?? new Error("Error al abrir IndexedDB"));
  });
}

function getAllRaw(db: IDBDatabase): Promise<ClientRecord[]> {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readonly");
    const store = tx.objectStore(STORE_NAME);
    const req = store.getAll();
    req.onsuccess = () => resolve((req.result as ClientRecord[]) ?? []);
    req.onerror = () => reject(req.error ?? new Error("Error al leer clientes"));
  });
}

function putManyRaw(db: IDBDatabase, records: ClientRecord[]): Promise<void> {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readwrite");
    const store = tx.objectStore(STORE_NAME);
    for (const r of records) {
      store.put(r);
    }
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error ?? new Error("Error al guardar clientes"));
  });
}

export async function ensureSeeded(): Promise<void> {
  if (typeof window === "undefined") return;
  const db = await openDb();
  const existing = await getAllRaw(db);
  const alreadySeeded = window.localStorage.getItem(SEED_FLAG) === "1";
  if (existing.length === 0 && !alreadySeeded) {
    await putManyRaw(db, SEED_CLIENTS);
    window.localStorage.setItem(SEED_FLAG, "1");
  } else if (existing.length > 0 && !alreadySeeded) {
    window.localStorage.setItem(SEED_FLAG, "1");
  }
}

export async function listClients(): Promise<ClientRecord[]> {
  await ensureSeeded();
  const db = await openDb();
  const all = await getAllRaw(db);
  return all.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export async function upsertClient(client: ClientRecord): Promise<ClientRecord> {
  await ensureSeeded();
  const db = await openDb();
  const updated: ClientRecord = {
    ...client,
    updatedAt: new Date().toISOString(),
  };
  await putManyRaw(db, [updated]);
  return updated;
}

export async function deleteClient(id: string): Promise<void> {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readwrite");
    const store = tx.objectStore(STORE_NAME);
    store.delete(id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error ?? new Error("Error al eliminar cliente"));
  });
}

export function createId(prefix: string): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return `${prefix}-${crypto.randomUUID().slice(0, 8)}`;
  }
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export async function compressImageFile(
  file: File,
  maxDimension = 1280,
  quality = 0.82
): Promise<string> {
  const rawDataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("No se pudo leer la imagen."));
    reader.readAsDataURL(file);
  });

  return new Promise<string>((resolve) => {
    const img = new Image();
    img.onload = () => {
      try {
        let { width, height } = img;
        if (width > maxDimension || height > maxDimension) {
          const ratio = Math.min(maxDimension / width, maxDimension / height);
          width = Math.max(1, Math.round(width * ratio));
          height = Math.max(1, Math.round(height * ratio));
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(rawDataUrl);
          return;
        }
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);
        const compressed = canvas.toDataURL("image/jpeg", quality);
        resolve(compressed.length < rawDataUrl.length ? compressed : rawDataUrl);
      } catch {
        resolve(rawDataUrl);
      }
    };
    img.onerror = () => resolve(rawDataUrl);
    img.src = rawDataUrl;
  });
}

export function exportClientsCsv(clients: ClientRecord[]): void {
  const headers = [
    "ID",
    "Nombre",
    "Teléfono",
    "Dirección",
    "Servicios",
    "Área (m2)",
    "Estado",
    "Origen",
    "Fotos",
    "Notas",
    "Fecha de Registro",
  ];
  const escapeCell = (val: string) => `"${String(val ?? "").replace(/"/g, '""')}"`;
  const rows = clients.map((c) =>
    [
      c.id,
      c.name,
      c.phone,
      c.address,
      c.services.join(" | "),
      c.areaM2,
      STATUS_META[c.status].label,
      c.source === "web_quote" ? "Cotización Web" : "Manual",
      String(c.images.length),
      c.notes,
      new Date(c.createdAt).toLocaleString("es-SV"),
    ]
      .map(escapeCell)
      .join(",")
  );
  const csv = "\uFEFF" + [headers.map(escapeCell).join(","), ...rows].join("\n");
  triggerDownload(csv, "habita-studio-clientes.csv", "text/csv;charset=utf-8;");
}

export function exportClientsJson(clients: ClientRecord[]): void {
  const json = JSON.stringify(clients, null, 2);
  triggerDownload(json, "habita-studio-clientes.json", "application/json");
}

function triggerDownload(content: string, filename: string, mime: string): void {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
