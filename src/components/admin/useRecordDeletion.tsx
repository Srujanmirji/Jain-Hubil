'use client';

import { useEffect, useRef, useState, type MouseEvent } from 'react';

interface Deletion {
  label: string;
  consequence: string;
  remove: () => Promise<void>;
}

export function useRecordDeletion() {
  const [pending, setPending] = useState<Deletion | null>(null);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const cancelButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const element = dialog.current;
    if (!pending || !element) return;
    if (typeof element.showModal === 'function') element.showModal();
    else element.setAttribute('open', '');
    cancelButton.current?.focus();
    return () => {
      if (element.open && typeof element.close === 'function') element.close();
      const target = opener.current?.isConnected ? opener.current : document.querySelector<HTMLElement>('main h1');
      if (!target) return;
      if (target.tabIndex === -1) target.setAttribute('tabindex', '-1');
      target.focus();
    };
  }, [pending]);

  function requestDeletion(event: MouseEvent<HTMLButtonElement>, request: Deletion) {
    opener.current = event.currentTarget;
    setFailed(false);
    setPending(request);
  }

  async function confirm() {
    if (!pending || busy) return;
    setBusy(true);
    setFailed(false);
    try {
      await pending.remove();
      setPending(null);
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  }

  const confirmation = pending && (
    <dialog
      ref={dialog}
      aria-label={`Delete ${pending.label}?`}
      className="jgi-confirm-dialog"
      onCancel={(event) => {
        event.preventDefault();
        if (!busy) setPending(null);
      }}
    >
      <h2 className="text-lg font-semibold text-jain-navy">Delete {pending.label}?</h2>
      <p className="mt-2 text-sm">{pending.consequence}</p>
      <p className="mt-1 text-sm text-jain-muted">This action is permanent.</p>
      {failed && <p role="alert" className="mt-3 text-sm">The deletion could not be completed. Try again.</p>}
      <div className="mt-5 flex flex-wrap justify-end gap-3">
        <button ref={cancelButton} className="jgi-admin-secondary" type="button" disabled={busy} onClick={() => setPending(null)}>Cancel</button>
        <button className="jgi-danger" type="button" disabled={busy} onClick={() => void confirm()}>{busy ? 'Deleting…' : 'Delete'}</button>
      </div>
    </dialog>
  );

  return { requestDeletion, confirmation };
}
