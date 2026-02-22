import { useState } from 'react';
import { Mic, MicOff } from 'lucide-react';

interface VoiceInputProps {
  onCodeGenerated: (code: string) => void;
  onTranscript?: (text: string) => void;
  onInterrupt?: () => void;
}

const VoiceInput = ({ onCodeGenerated, onTranscript, onInterrupt }: VoiceInputProps) => {
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState('');

  const toggleRecording = () => {
    if (isRecording) {
      setIsRecording(false);
      if (transcript) {
        console.log('Voice recording stopped, generating code...');
        onCodeGenerated('// Generated from voice input');
      }
    } else {
      setIsRecording(true);
      setTranscript('');
    }
  };

  const handleInterrupt = () => {
    setIsRecording(false);
    onInterrupt?.();
  };

  // Simulate transcript for demo
  const simulateTranscript = () => {
    if (isRecording) {
      const demo = 'Create a card component with a title, description, and a primary action button...';
      setTranscript(demo);
      onTranscript?.(demo);
    }
  };

  return (
    <div className="flex flex-col items-center gap-6 py-4">
      {/* Mic Button */}
      <div className="flex flex-col items-center gap-3">
        <button
          onClick={() => { toggleRecording(); setTimeout(simulateTranscript, 500); }}
          className={`w-20 h-20 rounded-full flex items-center justify-center border-2 border-primary transition-all duration-200 ${
            isRecording ? 'animate-pulse-ring' : 'hover:-translate-y-0.5 hover:shadow-violet-lg'
          }`}
          style={{
            background: 'radial-gradient(circle, hsl(255 47% 34%) 0%, hsl(224 28% 16%) 100%)',
          }}
          aria-label={isRecording ? 'Stop recording' : 'Start recording'}
        >
          {isRecording ? (
            <div className="relative">
              <MicOff size={32} className="text-primary" />
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-destructive rounded-full animate-pulse" />
            </div>
          ) : (
            <Mic size={32} className="text-primary" />
          )}
        </button>
        <p className="text-sm font-body text-foreground-secondary">
          {isRecording ? 'Listening...' : 'Click to speak'}
        </p>
      </div>

      {/* Transcript Area */}
      <div className="w-full min-h-[80px] max-h-[160px] overflow-y-auto bg-background-surface border border-border rounded-[10px] p-3">
        {transcript ? (
          <p className="text-[13px] font-mono text-foreground-secondary leading-relaxed">{transcript}</p>
        ) : (
          <p className="text-[13px] font-mono text-foreground-muted italic">Your description will appear here...</p>
        )}
      </div>

      {/* Interrupt Button */}
      {isRecording && (
        <button
          onClick={handleInterrupt}
          className="px-4 py-2 rounded-md text-xs font-body transition-colors duration-150"
          style={{
            background: 'rgba(239, 68, 68, 0.1)',
            border: '1px solid rgba(239, 68, 68, 0.3)',
            color: '#EF4444',
          }}
        >
          Stop & Interrupt
        </button>
      )}
    </div>
  );
};

export default VoiceInput;
