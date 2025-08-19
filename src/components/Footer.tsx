export default function Footer() {
  return (
    <footer className="border-t border-black/10 dark:border-white/10">
      <div className="mx-auto max-w-5xl px-4 py-6 text-sm flex flex-col items-center justify-center gap-2 text-center text-black/80 dark:text-white/80">
        <div>
          <p>Built and designed by Kuntal Pramanik.</p>
          <p>
            All rights reserved. ©{" "}
            <time
              suppressHydrationWarning
              dateTime={String(new Date().getFullYear())}
            >
              {new Date().getFullYear()}
            </time>
          </p>
        </div>
      </div>
    </footer>
  );
}
