export function Footer() {
  return (
    <footer className="container-edge border-t border-ink/10 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
        <p className="font-heading text-xs text-ink-faint">
          © {new Date().getFullYear()} Ayan Labs. All rights reserved.
        </p>
        <p className="font-heading text-xs text-ink-faint">
          Designed &amp; built by Ayan Atif — Karachi, Pakistan.
        </p>
      </div>
    </footer>
  );
}
