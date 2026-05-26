const DEFAULT_SERVER_URL = "http://localhost:6174";
const STORAGE_KEY = "ant.serverUrl";

export function getServerUrl(): string {
  if (typeof globalThis.localStorage !== "undefined") {
    return localStorage.getItem(STORAGE_KEY) ?? DEFAULT_SERVER_URL;
  }
  return DEFAULT_SERVER_URL;
}

export function setServerUrl(url: string): void {
  if (typeof globalThis.localStorage !== "undefined") {
    localStorage.setItem(STORAGE_KEY, url);
  }
}
