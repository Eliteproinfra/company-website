"use client";

import { useEffect, useId, useRef } from "react";
import { useFormStatus } from "react-dom";

/**
 * The submit button of an admin delete form, with a confirmation step.
 *
 * Goes INSIDE the <form action={delete…Action}>. The visible button only opens
 * the dialog; the one that submits the form is the dialog's own, so nothing is
 * deleted by a stray click (or before the page has hydrated).
 */
export default function DeleteButton({
  name,
  label = "Delete",
  className = "px-3 py-1.5",
}: {
  /** What is being deleted, as the admin knows it: “DLF The Grove”. */
  name: string;
  label?: string;
  className?: string;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const { pending } = useFormStatus();
  const wasPending = useRef(false);

  // A refused delete comes back to the same list with this row still on it, and
  // the open dialog would cover the error message.
  useEffect(() => {
    if (wasPending.current && !pending) dialogRef.current?.close();
    wasPending.current = pending;
  }, [pending]);

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        className={`rounded-lg border border-red-200 text-xs font-semibold text-red-700 hover:bg-red-50 ${className}`}
      >
        {label}
      </button>
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        className="m-auto w-[calc(100%-2rem)] max-w-md whitespace-normal rounded-xl bg-white p-6 text-left shadow-xl backdrop:bg-black/50"
      >
        <h2 id={titleId} className="text-lg font-bold text-dark-black">
          Delete this permanently?
        </h2>
        <p className="mt-2 break-words text-sm text-neutral-500">
          <strong className="text-dark-black">{name}</strong> will be deleted. This cannot be undone.
        </p>
        <div className="mt-6 flex justify-end gap-3">
          {/* First in the dialog, so it takes focus and Enter cancels. */}
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            disabled={pending}
            className="rounded-lg border border-neutral-200 px-4 py-2 text-sm font-semibold text-dark-black hover:bg-neutral-50 disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={pending}
            className="rounded-lg bg-red-700 px-4 py-2 text-sm font-semibold text-white hover:bg-red-800 disabled:opacity-50"
          >
            {pending ? "Deleting…" : "Yes, delete"}
          </button>
        </div>
      </dialog>
    </>
  );
}
