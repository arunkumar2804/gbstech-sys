/**
 * Temporary mobile-only beta notice.
 * Remove this component and its wrapper in src/app/layout.tsx when ready.
 */
export function MobileBetaNotice() {
  return (
    <div className="flex flex-1 items-center justify-center px-6 text-center md:hidden">
      <p className="text-base text-ink-primary">
        This site is currently in beta version. The mobile version will be
        released soon.
      </p>
    </div>
  );
}
