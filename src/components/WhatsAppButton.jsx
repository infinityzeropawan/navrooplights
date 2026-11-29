export default function WhatsAppButton() {
  const message = encodeURIComponent(
    'Hello NavRoop Lights, I would like to enquire about architectural lighting fixtures.'
  );
  const href = `https://wa.me/918114143636?text=${message}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float"
      aria-label="Chat with NavRoop Lights on WhatsApp (+91 81141 43636)"
    >
      <span className="whatsapp-float__pulse" aria-hidden="true" />
      <svg viewBox="0 0 32 32" width="26" height="26" fill="currentColor" aria-hidden="true">
        <path d="M16.04 2.67c-7.36 0-13.34 5.98-13.34 13.34 0 2.35.61 4.64 1.78 6.67L2.59 29.5l7.01-1.84a13.28 13.28 0 0 0 6.44 1.66h.01c7.36 0 13.34-5.98 13.34-13.34 0-3.56-1.39-6.91-3.91-9.43a13.25 13.25 0 0 0-9.44-3.88Zm0 24.42h-.01a11.06 11.06 0 0 1-5.64-1.54l-.4-.24-4.16 1.09 1.11-4.05-.26-.42a11.05 11.05 0 0 1-1.7-5.92c0-6.11 4.97-11.08 11.09-11.08 2.96 0 5.74 1.15 7.83 3.25a11.01 11.01 0 0 1 3.24 7.84c0 6.11-4.98 11.07-11.1 11.07Zm6.08-8.3c-.33-.17-1.97-.97-2.27-1.08-.31-.11-.53-.17-.75.17-.22.33-.86 1.08-1.06 1.3-.2.22-.39.25-.72.08-.33-.17-1.4-.52-2.67-1.65-.99-.88-1.66-1.97-1.85-2.3-.19-.33-.02-.51.15-.68.15-.15.33-.39.5-.58.17-.2.22-.33.33-.56.11-.22.06-.42-.03-.58-.08-.17-.75-1.81-1.03-2.48-.27-.65-.55-.56-.75-.57h-.64c-.22 0-.58.08-.89.42-.31.33-1.17 1.14-1.17 2.78s1.2 3.22 1.36 3.45c.17.22 2.35 3.59 5.7 5.03.8.34 1.42.55 1.91.7.8.25 1.53.22 2.11.13.64-.1 1.97-.81 2.25-1.59.28-.78.28-1.45.2-1.59-.09-.14-.31-.22-.64-.39Z" />
      </svg>
      <span className="whatsapp-float__label">WhatsApp</span>
    </a>
  );
}

