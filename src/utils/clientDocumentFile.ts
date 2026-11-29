import { supabase } from "@/integrations/supabase/client";

export function clientDocumentPath(value: string): string {
  let path = value;
  if (/^https?:\/\//i.test(value)) {
    const url = new URL(value);
    const match = url.pathname.match(/^\/storage\/v1\/object\/(?:public|sign|authenticated)\/client-documents\/(.+)$/);
    if (!match?.[1]) throw new Error("Invalid client document location.");
    path = decodeURIComponent(match[1]);
  }
  if (!path || path.startsWith("/") || path.split("/").some(part => !part || part === "." || part === "..")) {
    throw new Error("Invalid client document location.");
  }
  return path;
}

/** Always authorize the current user before returning private bytes. */
export async function downloadClientDocument(value: string): Promise<Blob> {
  const { data, error } = await supabase.storage.from("client-documents").download(clientDocumentPath(value));
  if (error || !data) throw error || new Error("The file could not be opened.");
  return data;
}