import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import type { ReactNode } from "react";

type ModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  kicker?: string;
  title: string;
  description: string;
  media?: ReactNode;
  children?: ReactNode;
};

export function Modal({ open, onOpenChange, kicker, title, description, media, children }: ModalProps) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/70" />
        <Dialog.Content className="modal-panel fixed inset-x-4 top-1/2 z-50 -translate-y-1/2 bg-bg sm:inset-x-auto sm:left-1/2 sm:w-full sm:max-w-3xl sm:-translate-x-1/2">
          {media ? <div className="overflow-hidden">{media}</div> : null}
          <div className="px-5 py-6 sm:px-8 sm:py-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                {kicker ? <p className="eyebrow mb-2">{kicker}</p> : null}
                <Dialog.Title className="font-display text-4xl leading-none text-ink">{title}</Dialog.Title>
              </div>
              <Dialog.Close
                className="press grid size-11 shrink-0 place-items-center border border-line text-ink"
                aria-label="Закрыть"
              >
                <X className="size-5" aria-hidden="true" />
              </Dialog.Close>
            </div>
            <Dialog.Description className="mt-4 text-base leading-relaxed text-ink">
              {description}
            </Dialog.Description>
            {children}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
