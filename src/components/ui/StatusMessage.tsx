import { AlertCircle, Loader2, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StatusMessageProps {
  message: string;
  type?: 'loading' | 'error' | 'success';
}

export default function StatusMessage({
  message,
  type = 'loading',
}: StatusMessageProps) {
  const baseClasses =
    'flex items-center gap-3 p-4 rounded-lg border';

  const styles = {
    loading: 'bg-blue-500/10 border-blue-500/20 text-blue-300',
    error: 'bg-red-500/10 border-red-500/20 text-red-300',
    success: 'bg-green-500/10 border-green-500/20 text-green-300',
  };

  const icons = {
    loading: <Loader2 className="h-5 w-5 animate-spin flex-shrink-0" />,
    error: <AlertCircle className="h-5 w-5 flex-shrink-0" />,
    success: <CheckCircle2 className="h-5 w-5 flex-shrink-0" />,
  };

  return (
    <div className={cn(baseClasses, styles[type])}>
      {icons[type]}
      <span>{message}</span>
    </div>
  );
}
