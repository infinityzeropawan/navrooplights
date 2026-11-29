import { useStore } from '../store/useStore.js';

export default function Toast() {
  const toast = useStore((s) => s.toast);
  if (!toast) return null;

  return (
    <aside className="toast" role="status" aria-live="polite">
      <span className="toast__dot" aria-hidden="true" />
      <span className="toast__message">{toast.message}</span>
    </aside>
  );
}

