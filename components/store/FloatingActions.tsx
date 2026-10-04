import { WhatsAppButton } from "./WhatsAppButton";
import { BackToTopButton } from "./BackToTopButton";

export function FloatingActions() {
  return (
    <div className="fixed bottom-6 right-6 z-30 flex flex-col items-center gap-3">
      <BackToTopButton />
      <WhatsAppButton />
    </div>
  );
}
