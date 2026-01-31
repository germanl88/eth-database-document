'use client';

import { useEffect, useState } from 'react';
import { CheckCircle2, XCircle, AlertTriangle, Info } from 'lucide-react';
import { cn } from '@/lib/utils';

export type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface ToastProps {
  id: string;
  message: string;
  type: ToastType;
  duration?: number;
  action?: {
    label: string;
    onClick: () => void;
  };
  onClose: (id: string) => void;
}

export function Toast({ id, message, type, duration = 5000, action, onClose }: ToastProps) {
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    if (duration <= 0) return;

    const timer = setTimeout(() => {
      setIsClosing(true);
      setTimeout(() => onClose(id), 200);
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, id, onClose]);

  const icons = {
    success: CheckCircle2,
    error: XCircle,
    warning: AlertTriangle,
    info: Info
  };

  const colors = {
    success: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500',
    error: 'bg-destructive/10 border-destructive/20 text-destructive',
    warning: 'bg-amber-500/10 border-amber-500/20 text-amber-500',
    info: 'bg-primary/10 border-primary/20 text-primary'
  };

  const Icon = icons[type];

  return (
    <div
      className={cn(
        "flex items-start gap-3 p-4 rounded-xl border shadow-lg backdrop-blur-md transition-all duration-300 pointer-events-auto min-w-[300px]",
        colors[type],
        isClosing ? 'animate-accordion-up opacity-0' : 'animate-accordion-down opacity-100'
      )}
      role="alert"
    >
      <Icon className="w-5 h-5 flex-shrink-0 mt-0.5" />
      <div className="flex-1 text-sm font-medium">
        <p>{message}</p>
      </div>
      <div className="flex gap-2 ml-auto flex-shrink-0">
        {action && (
          <button
            onClick={action.onClick}
            className="text-xs font-bold hover:underline"
          >
            {action.label}
          </button>
        )}
        <button
          onClick={() => {
            setIsClosing(true);
            setTimeout(() => onClose(id), 200);
          }}
          className="text-current opacity-70 hover:opacity-100 transition-opacity"
          aria-label="Close notification"
        >
          <XCircle className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

export function ToastContainer({ toasts, onClose }: { toasts: ToastProps[]; onClose: (id: string) => void }) {
  return (
    <div className="fixed top-4 right-4 z-[100] flex flex-col gap-2 max-w-sm pointer-events-none">
      {toasts.map((toast) => (
        <Toast key={toast.id} {...toast} onClose={onClose} />
      ))}
    </div>
  );
}

export function useToast() {
  const [toasts, setToasts] = useState<ToastProps[]>([]);

  const addToast = (message: string, type: ToastType = 'info', duration = 5000) => {
    const id = `${Date.now()}-${Math.random()}`;
    const toast: ToastProps = {
      id,
      message,
      type,
      duration,
      onClose: removeToast
    };
    setToasts((prev) => [...prev, toast]);
    return id;
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return { toasts, addToast, removeToast };
}
