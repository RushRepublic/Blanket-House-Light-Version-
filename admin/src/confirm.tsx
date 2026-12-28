import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";

// A confirmation popup that lives inside the admin page (instead of the browser's own alert box).
// Usage:  const confirm = useConfirm();  if (!(await confirm({ title, message, confirmLabel, danger }))) return;

export type ConfirmOptions = {
  title: string;
  message?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  danger?: boolean;
};

type Pending = ConfirmOptions & { resolve: (ok: boolean) => void };

const Ctx = createContext<((o: ConfirmOptions) => Promise<boolean>) | null>(null);

export function ConfirmProvider({ children }: { children: ReactNode }) {
  const [pending, setPending] = useState<Pending | null>(null);
  const cancelBtn = useRef<HTMLButtonElement>(null);
  const okBtn = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  const confirm = useCallback(
    (o: ConfirmOptions) =>
      new Promise<boolean>((resolve) => {
        opener.current = document.activeElement as HTMLElement | null;
        setPending({ ...o, resolve });
      }),
    [],
  );

  const close = useCallback((ok: boolean) => {
    setPending((p) => {
      p?.resolve(ok);
      return null;
    });
    opener.current?.focus?.();
  }, []);

  useEffect(() => {
    if (!pending) return;
    // The safe choice is focused first, so Enter never deletes by accident.
    (pending.danger ? cancelBtn : okBtn).current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close(false);
      } else if (e.key === "Tab") {
        const a = cancelBtn.current;
        const b = okBtn.current;
        if (!a || !b) return;
        const first = a;
        const last = b;
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [pending, close]);

  return (
    <Ctx.Provider value={confirm}>
      {children}
      {pending && (
        <div className="adm adm-modal" onMouseDown={(e) => { if (e.target === e.currentTarget) close(false); }}>
          <div className="adm-modal__box" role="alertdialog" aria-modal="true" aria-labelledby="adm-modal-title" aria-describedby={pending.message ? "adm-modal-msg" : undefined}>
            <h2 id="adm-modal-title" className="adm-modal__title">{pending.title}</h2>
            {pending.message && <p id="adm-modal-msg" className="adm-modal__msg">{pending.message}</p>}
            <div className="adm-modal__actions">
              <button ref={cancelBtn} type="button" className="adm-btn" onClick={() => close(false)}>{pending.cancelLabel ?? "Cancel"}</button>
              <button ref={okBtn} type="button" className={`adm-btn ${pending.danger ? "adm-btn--dangersolid" : "adm-btn--primary"}`} onClick={() => close(true)}>{pending.confirmLabel ?? "OK"}</button>
            </div>
          </div>
        </div>
      )}
    </Ctx.Provider>
  );
}

export function useConfirm() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useConfirm must be used inside ConfirmProvider");
  return c;
}
