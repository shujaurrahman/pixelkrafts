import { navigation } from "@/content/navigation";

// The first stop for keyboard users. It waits above the window and drops in when focused.
export function SkipLink() {
  return (
    <a
      href="#main"
      className="fixed top-3 left-3 z-70 inline-flex min-h-11 -translate-y-[calc(100%+1rem)] items-center rounded-sm bg-ink px-4 text-small font-medium text-paper transition-transform duration-(--duration-fast) ease-out focus:translate-y-0 motion-reduce:transition-none"
    >
      {navigation.skipLink}
    </a>
  );
}
