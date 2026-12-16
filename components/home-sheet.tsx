"use client";

import { Sheet } from "./sheet";

/** Nach „Spiel beenden“: noch ein Spiel (erst Optionen wählen) oder abrechnen? */
export function HomeSheet({
  open,
  onAnother,
  onSettle,
  onClose,
}: {
  open: boolean;
  onAnother: () => void;
  onSettle: () => void;
  onClose: () => void;
}) {
  return (
    <Sheet open={open} onClose={onClose} title="Wird schon heim gegangen? 🏠">
      <div className="flex flex-col gap-2">
        <button className="btn btn-accent w-full !py-3.5 text-base" onClick={onAnother}>
          Nein, noch eine Runde 🃏
        </button>
        <button className="btn btn-ghost w-full !py-3.5 text-base" onClick={onSettle}>
          Ja, jetzt wird abgerechnet 💶
        </button>
      </div>
    </Sheet>
  );
}
