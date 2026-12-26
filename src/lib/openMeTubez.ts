export const PLAY_STORE_URL =
  "https://play.google.com/store/search?q=metubez&c=apps&hl=en_IN";
export const APP_STORE_URL =
  "https://apps.apple.com/in/app/metubez-made-for-by-india/id6782786496";
const ANDROID_INTENT =
  "intent://feed#Intent;scheme=metubez;package=com.twenties.metubez;S.browser_fallback_url=https%3A%2F%2Fplay.google.com%2Fstore%2Fsearch%3Fq%3Dmetubez%26c%3Dapps%26hl%3Den_IN;end";
const IOS_SCHEME = "metubez://feed";

export function openMeTubez() {
  if (typeof window === "undefined") return;
  const ua = window.navigator.userAgent || "";
  const isAndroid = /Android/i.test(ua);
  const isIOS = /iPhone|iPad|iPod/i.test(ua);

  if (isAndroid) {
    window.location.href = ANDROID_INTENT;
    return;
  }

  if (isIOS) {
    const start = Date.now();
    const timer = window.setTimeout(() => {
      if (!document.hidden && Date.now() - start < 2000) {
        window.location.href = APP_STORE_URL;
      }
    }, 1200);
    const onVisibilityChange = () => {
      if (document.hidden) {
        window.clearTimeout(timer);
        document.removeEventListener("visibilitychange", onVisibilityChange);
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);
    window.location.href = IOS_SCHEME;
    return;
  }

  window.open(PLAY_STORE_URL, "_blank", "noopener,noreferrer");
}
