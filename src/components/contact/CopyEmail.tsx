import { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';

type Props = {
  email: string;
};

export default function CopyEmail({ email }: Props) {
  const [state, setState] = useState<'idle' | 'copied' | 'error'>('idle');
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setState('copied');
    } catch {
      try {
        const field = document.createElement('textarea');
        field.value = email;
        field.setAttribute('readonly', '');
        field.style.position = 'fixed';
        field.style.opacity = '0';
        document.body.appendChild(field);
        field.select();
        const success = document.execCommand('copy');
        document.body.removeChild(field);
        setState(success ? 'copied' : 'error');
      } catch {
        setState('error');
      }
    }

    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setState('idle'), 2200);
  };

  return (
    <button
      type="button"
      className="copy-email"
      onClick={copy}
      aria-label={`Copy email address ${email}`}
    >
      {state === 'copied' ? (
        <Check size={13} strokeWidth={1.8} aria-hidden="true" />
      ) : (
        <Copy size={13} strokeWidth={1.6} aria-hidden="true" />
      )}
      <span aria-live="polite">
        {state === 'copied' ? 'Copied' : state === 'error' ? 'Select email' : 'Copy email'}
      </span>
    </button>
  );
}
