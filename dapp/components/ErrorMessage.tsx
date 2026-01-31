import { AlertCircle, RotateCcw } from 'lucide-react';
import { cn } from '@/lib/utils'; // Assuming you have a cn utility, otherwise import clsx/tailwind-merge directly or define it.

interface ErrorMessageProps {
    message: string;
    title?: string;
    className?: string;
    retryAction?: () => void;
    retryLabel?: string;
    secondaryAction?: () => void;
    secondaryLabel?: string;
}

export function ErrorMessage({
    message,
    title = "Error",
    className,
    retryAction,
    retryLabel = "Try Again",
    secondaryAction,
    secondaryLabel = "Cancel"
}: ErrorMessageProps) {
    if (!message) return null;

    return (
        <div className={cn(
            "rounded-xl p-4 flex gap-3 animate-shake",
            "bg-destructive/10 border border-destructive/20 text-destructive dark:text-red-400 dark:border-red-500/30",
            className
        )}>
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
            <div className="flex-1">
                <h4 className="font-semibold text-sm mb-1">{title}</h4>
                <p className="text-sm opacity-90 break-all">{message}</p>

                <div className="flex gap-2 mt-3">
                    {retryAction && (
                        <button
                            onClick={retryAction}
                            className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider hover:bg-destructive/10 px-3 py-1.5 rounded-lg transition-colors"
                        >
                            <RotateCcw className="w-3 h-3" /> {retryLabel}
                        </button>
                    )}
                    {secondaryAction && (
                        <button
                            onClick={secondaryAction}
                            className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider hover:bg-destructive/10 px-3 py-1.5 rounded-lg transition-colors border border-destructive/20"
                        >
                            {secondaryLabel}
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}
