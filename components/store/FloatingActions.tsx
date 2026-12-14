import { WhatsAppButton } from "./WhatsAppButton";
import { BackToTopButton } from "./BackToTopButton";
import { CartFloatingButton } from "./CartFloatingButton";

export function FloatingActions() {
  return (
    <>
      <div className="fixed right-[5px] top-1/2 z-30 flex -translate-y-1/2 flex-col items-center gap-3 rounded-2xl border border-border/60 bg-background/95 p-2 shadow-lg backdrop-blur">
        <CartFloatingButton />
        <WhatsAppButton />
      </div>
      <div className="fixed bottom-6 right-6 z-30 flex flex-col items-center gap-3">
        <BackToTopButton />
      </div>
    </>
  );
}
