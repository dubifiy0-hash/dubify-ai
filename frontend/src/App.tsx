import React, { useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function App() {
  const [file, setFile] = useState<File | null>(null);
  const [sourceLang, setSourceLang] = useState<string>('Chinese');
  const [targetLang, setTargetLang] = useState<string>('English');
  const [voiceTone, setVoiceTone] = useState<string>('Neutral');

  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [statusText, setStatusText] = useState<string>('');
  const [dubbedUrl, setDubbedUrl] = useState<string | null>(null);
  const [translatedScript, setTranslatedScript] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;

    if (!selectedFile.type.startsWith('video/') && !selectedFile.type.startsWith('audio/')) {
      setError('দয়া করে একটি সঠিক ভিডিও বা অডিও ফাইল আপলোড করুন।');
      return;
    }

    setError(null);
    setFile(selectedFile);
    setDubbedUrl(null);
    setTranslatedScript(null);
  };

  const startDubbing = async () => {
    if (!file) {
      setError('ডাবিং শুরু করার আগে একটি ফাইল সিলেক্ট করুন।');
      return;
    }

    setError(null);
    setIsProcessing(true);
    setStatusText('ফাইল আপলোড ও AI অনুবাদ চলছে...');

    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('sourceLang', sourceLang);
      formData.append('targetLang', targetLang);
      formData.append('voiceTone', voiceTone);

      const response = await fetch(`${API_URL}/api/dub`, {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'সার্ভারে সমস্যা হয়েছে');
      }

      setDubbedUrl(data.outputUrl);
      setTranslatedScript(data.translatedText);
    } catch (err: any) {
      setError(err.message || 'ডাবিং প্রসেস করার সময় একটি সমস্যা হয়েছে।');
    } finally {
      setIsProcessing(false);
      setStatusText('');
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-xl bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
        <div className="border-b border-slate-800 pb-4">
          <h1 className="text-2xl font-bold text-indigo-400">Dubifi AI Studio</h1>
          <p className="text-sm text-slate-400 mt-1">Gemini AI দিয়ে ভিডিও এবং অডিও ডাবিং</p>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/50 text-red-400 text-sm px-4 py-3 rounded-lg">
            {error}
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            ১. ভিডিও বা অডিও ফাইল নির্বাচন করুন
          </label>
          <input
            type="file"
            accept="video/*,audio/*"
            onChange={handleUpload}
            className="block w-full text-sm text-slate-400
              file:mr-4 file:py-2.5 file:px-4
              file:rounded-lg file:border-0
              file:text-sm file:font-semibold
              file:bg-indigo-600 file:text-white
              hover:file:bg-indigo-500 cursor-pointer
              bg-slate-800/60 rounded-lg border border-slate-700"
          />
          {file && (
            <p className="text-xs text-emerald-400 mt-2">
              ফাইল: {file.name} ({(file.size / (1024 * 1024)).toFixed(2)} MB)
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-400 mb-1.5">মূল ভাষা</label>
            <select
              value={sourceLang}
              onChange={(e) => setSourceLang(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-indigo-500"
            >
              <option value="Chinese">Chinese</option>
              <option value="English">English</option>
              <option value="Bengali">Bengali</option>
              <option value="Hindi">Hindi</option>
              <option value="Spanish">Spanish</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-400 mb-1.5">টার্গেট ভাষা</label>
            <select
              value={targetLang}
              onChange={(e) => setTargetLang(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-indigo-500"
            >
              <option value="English">English</option>
              <option value="Bengali">Bengali</option>
              <option value="Chinese">Chinese</option>
              <option value="Hindi">Hindi</option>
              <option value="Arabic">Arabic</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-400 mb-1.5">ভয়েস টোন</label>
            <select
              value={voiceTone}
              onChange={(e) => setVoiceTone(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-indigo-500"
            >
              <option value="Neutral">Neutral</option>
              <option value="Cheerful">Cheerful</option>
              <option value="Serious">Serious</option>
              <option value="Dramatic">Dramatic</option>
            </select>
          </div>
        </div>

        <button
          onClick={startDubbing}
          disabled={isProcessing || !file}
          className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-700 disabled:text-slate-400 font-semibold rounded-xl transition duration-200 cursor-pointer"
        >
          {isProcessing ? statusText : 'Start Dubbing'}
        </button>

        {dubbedUrl && (
          <div className="pt-4 border-t border-slate-800 space-y-4">
            <h3 className="text-sm font-medium text-emerald-400">ডাবিং সম্পন্ন হয়েছে!</h3>

            {translatedScript && (
              <div className="bg-slate-800/80 p-3 rounded-lg border border-slate-700">
                <p className="text-xs text-slate-400 mb-1">অনুবাদিত স্ক্রিপ্ট:</p>
                <p className="text-sm text-slate-200">{translatedScript}</p>
              </div>
            )}

            {file?.type.startsWith('video/') ? (
              <video src={dubbedUrl} controls className="w-full rounded-lg bg-black max-h-64" />
            ) : (
              <audio src={dubbedUrl} controls className="w-full" />
            )}

            <a
              href={dubbedUrl}
              download={`dubbed_${targetLang}_${file?.name || 'output'}`}
              target="_blank"
              rel="noreferrer"
              className="inline-block w-full text-center py-2.5 px-4 bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-medium rounded-lg transition"
            >
              ফাইল ডাউনলোড করুন
            </a>
          </div>
        )}
      </div>
    </div>
  );
    }
              
