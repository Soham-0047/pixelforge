import { useState } from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ModeSelector from '@/components/modes/ModeSelector';
import UploadZone from '@/components/modes/UploadZone';
import VoiceInput from '@/components/modes/VoiceInput';
import UrlNavigator from '@/components/modes/UrlNavigator';
import CodePreview from '@/components/preview/CodePreview';
import AccessibilityPanel from '@/components/pipeline/AccessibilityPanel';
import ShipButton from '@/components/pipeline/ShipButton';
import PipelineStatus from '@/components/pipeline/PipelineStatus';
import HistorySidebar, { HistoryItem } from '@/components/history/HistorySidebar';
import FallbackBanner from '@/components/ui/FallbackBanner';

type Mode = 'screenshot' | 'voice' | 'url';
type Stage = 'idle' | 'generating' | 'preview' | 'shipping' | 'shipped';

const Index = () => {
  const [mode, setMode] = useState<Mode>('screenshot');
  const [stage, setStage] = useState<Stage>('idle');
  const [generatedCode, setGeneratedCode] = useState('');
  const [statusMsg, setStatusMsg] = useState('');
  const [layerNotice, setLayerNotice] = useState('');
  const [issueUrl, setIssueUrl] = useState('');
  const [error, setError] = useState('');
  const [showHistory, setShowHistory] = useState(false);
  const [apiKey, setApiKey] = useState('');
  const [historyItems, setHistoryItems] = useState<HistoryItem[]>([]);

  // Placeholder handlers
  const handleImage = (file: File) => {
    console.log('Image uploaded:', file.name);
    setStage('generating');
    setStatusMsg('Reading image dimensions...');
    // Simulate generation
    setTimeout(() => {
      const demoCode = `import React from 'react';\n\nconst GeneratedCard = () => {\n  return (\n    <div className="p-6 rounded-xl bg-white shadow-lg">\n      <h2 className="text-xl font-bold">Card Title</h2>\n      <p className="text-gray-600 mt-2">\n        This component was generated from your screenshot.\n      </p>\n      <button className="mt-4 px-4 py-2 bg-violet-600 text-white rounded-lg">\n        Action\n      </button>\n    </div>\n  );\n};\n\nexport default GeneratedCard;`;
      setGeneratedCode(demoCode);
      setStage('preview');
      setStatusMsg('');
      setHistoryItems(prev => [{ id: Date.now().toString(), mode: 'screenshot', code: demoCode, timestamp: new Date() }, ...prev]);
    }, 2500);
  };

  const handleVoiceCode = (code: string) => {
    console.log('Voice code generated:', code);
    const demoCode = `import React from 'react';\n\nconst VoiceComponent = () => {\n  return (\n    <div className="flex flex-col gap-4 p-8">\n      <h1 className="text-2xl font-bold">Voice Generated</h1>\n      <p className="text-muted-foreground">\n        Built from your voice description.\n      </p>\n    </div>\n  );\n};\n\nexport default VoiceComponent;`;
    setGeneratedCode(demoCode);
    setStage('preview');
    setHistoryItems(prev => [{ id: Date.now().toString(), mode: 'voice', code: demoCode, timestamp: new Date() }, ...prev]);
  };

  const handleShip = (projectId: string, token: string) => {
    console.log('Shipping to GitLab:', projectId);
    setStage('shipping');
    setTimeout(() => {
      setIssueUrl(`https://gitlab.com/${projectId}/-/issues/1`);
      setStage('shipped');
    }, 2000);
  };

  const handleLoadHistory = (code: string) => {
    setGeneratedCode(code);
    setStage('preview');
    setShowHistory(false);
  };

  const handleDeleteHistory = (id: string) => {
    setHistoryItems(prev => prev.filter(item => item.id !== id));
  };

  const accessibilityIssues = stage === 'preview' ? [
    { description: 'Missing alt attribute on image', status: 'fixed' as const },
    { description: 'Button lacks accessible name', status: 'fixed' as const },
  ] : [];

  return (
    <div className="min-h-screen flex flex-col">
      <Header apiKey={apiKey} onApiKeyChange={setApiKey} onHistoryClick={() => setShowHistory(true)} />

      {/* Main content */}
      <main className="flex-1 pt-16 flex flex-col md:flex-row">
        {/* Left Panel */}
        <div className="w-full md:w-[480px] md:min-w-[480px] border-r border-border p-6 space-y-6 overflow-y-auto animate-slide-in-left"
          style={{ maxHeight: 'calc(100vh - 64px)' }}>
          <ModeSelector mode={mode} onModeChange={setMode} />

          {/* Mode content with fade transition */}
          <div className="transition-opacity duration-150" key={mode}>
            {mode === 'screenshot' && (
              <UploadZone onUpload={handleImage} isLoading={stage === 'generating'} statusMsg={statusMsg} />
            )}
            {mode === 'voice' && (
              <VoiceInput
                onCodeGenerated={handleVoiceCode}
                onTranscript={(t) => console.log('Transcript:', t)}
                onInterrupt={() => console.log('Interrupted')}
              />
            )}
            {mode === 'url' && (
              <UrlNavigator onScreenshotReady={handleImage} isLoading={stage === 'generating'} statusMsg={statusMsg} />
            )}
          </div>

          {/* Error */}
          {error && (
            <div role="alert" className="animate-shake">
              <FallbackBanner layer="retry" message={error} />
            </div>
          )}

          {/* Layer notice */}
          {layerNotice && <FallbackBanner layer="demo" message={layerNotice} />}

          {/* Post-generation controls */}
          {stage === 'preview' && (
            <div className="space-y-4 animate-fade-in-up">
              <AccessibilityPanel issues={accessibilityIssues} />
              <ShipButton onShip={handleShip} isShipping={stage === ('shipping' as Stage)} isShipped={stage === ('shipped' as Stage)} />
            </div>
          )}

          {stage === 'shipping' && (
            <div className="space-y-4 animate-fade-in-up">
              <ShipButton onShip={handleShip} isShipping={true} isShipped={false} />
            </div>
          )}

          {stage === 'shipped' && (
            <div className="space-y-4 animate-fade-in-up">
              <PipelineStatus issueUrl={issueUrl} />
            </div>
          )}
        </div>

        {/* Right Panel */}
        <div className="flex-1 p-6 overflow-y-auto animate-fade-in-delayed" style={{ maxHeight: 'calc(100vh - 64px)' }}>
          <CodePreview code={generatedCode} isLoading={stage === 'generating'} />
        </div>
      </main>

      {/* Footer */}
      {(stage === 'preview' || stage === 'shipped') && <Footer />}

      {/* History Sidebar */}
      {showHistory && (
        <HistorySidebar
          items={historyItems}
          onLoad={handleLoadHistory}
          onDelete={handleDeleteHistory}
          onClose={() => setShowHistory(false)}
        />
      )}
    </div>
  );
};

export default Index;
