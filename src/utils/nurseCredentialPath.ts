/** Resolve legacy stored URLs as paths, never as public download links. */
export function nurseCredentialPath(value: string): string {
  let path = value;
  if (/^https?:\/\//i.test(value)) {
    const url = new URL(value);
    const match = url.pathname.match(/^\/storage\/v1\/object\/(?:public|sign|authenticated)\/nurse-credentials\/(.+)$/);
    if (!match?.[1]) throw new Error("Invalid nurse credential location.");
    path = decodeURIComponent(match[1]);
  }
  if (!path || path.startsWith("/") || path.split("/").some((part) => !part || part === "." || part === "..")) {
    throw new Error("Invalid nurse credential location.");
  }
  return path;
}