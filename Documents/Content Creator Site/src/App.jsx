import React, { useState, useRef, useEffect } from 'react';
import { 
  Video, 
  Image as ImageIcon, 
  FileText, 
  Upload, 
  Mic, 
  Subtitles, 
  Wand2, 
  Play, 
  CheckCircle, 
  AlertCircle,
  Plus,
  Trash2,
  Download,
  Copy
} from 'lucide-react';

/* Senior Programmer Note:
  This application uses a simulated backend for Video Processing (due to browser limitations)
  and connects to Gemini API for Text and Image generation capabilities.
  
  Styling: Tailwind CSS
  Icons: Lucide React
*/

const ContentForge = () => {
  const [activeTab, setActiveTab] = useState('video');
  const apiKey = ""; // API Key provided by execution environment

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans selection:bg-indigo-500 selection:text-white">
      {/* Navigation Bar */}
      <nav className="border-b border-slate-700 bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-2 rounded-lg">
                <Wand2 className="w-6 h-6 text-white" />
              </div>
              <span className="font-bold text-xl tracking-tight">Content<span className="text-indigo-400">Forge</span></span>
            </div>
            <div className="flex space-x-1">
              <NavButton 
                active={activeTab === 'video'} 
                onClick={() => setActiveTab('video')} 
                icon={<Video size={18} />} 
                label="Video Content" 
              />
              <NavButton 
                active={activeTab === 'image'} 
                onClick={() => setActiveTab('image')} 
                icon={<ImageIcon size={18} />} 
                label="Image Content" 
              />
              <NavButton 
                active={activeTab === 'text'} 
                onClick={() => setActiveTab('text')} 
                icon={<FileText size={18} />} 
                label="Text Content" 
              />
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'video' && <VideoStudio />}
        {activeTab === 'image' && <ImageStudio apiKey={apiKey} />}
        {activeTab === 'text' && <TextStudio apiKey={apiKey} />}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 mt-12 py-6 text-center text-slate-500 text-sm">
        <p>© 2024 ContentForge. Powered by AI Technology for Myanmar Creators.</p>
      </footer>
    </div>
  );
};

// --- Sub Components ---

const NavButton = ({ active, onClick, icon, label }) => (
  <button
    onClick={onClick}
    className={`flex items-center gap-2 px-4 py-2 rounded-md transition-all duration-200 ${
      active 
        ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' 
        : 'text-slate-400 hover:text-white hover:bg-slate-800'
    }`}
  >
    {icon}
    <span className="hidden sm:inline font-medium">{label}</span>
  </button>
);

// --- 1. Video Studio Component ---
const VideoStudio = () => {
  const [mode, setMode] = useState('translate'); // 'translate' or 'generate'

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-3 space-y-2">
        <div className="bg-slate-800 rounded-xl p-4 border border-slate-700">
          <h3 className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-3">Video Tools</h3>
          <button 
            onClick={() => setMode('translate')}
            className={`w-full text-left p-3 rounded-lg mb-2 flex items-center gap-3 transition-colors ${mode === 'translate' ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/30' : 'hover:bg-slate-700 text-slate-300'}`}
          >
            <Subtitles size={18} />
            <div>
              <div className="font-semibold">ဘာသာပြန်ရန်</div>
              <div className="text-xs opacity-70">Subtitle & Dubbing</div>
            </div>
          </button>
          <button 
            onClick={() => setMode('generate')}
            className={`w-full text-left p-3 rounded-lg flex items-center gap-3 transition-colors ${mode === 'generate' ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/30' : 'hover:bg-slate-700 text-slate-300'}`}
          >
            <Wand2 size={18} />
             <div>
              <div className="font-semibold">AI Video ထုတ်လုပ်ရန်</div>
              <div className="text-xs opacity-70">Generate New Video</div>
            </div>
          </button>
        </div>
      </div>

      <div className="lg:col-span-9">
        {mode === 'translate' ? <VideoTranslator /> : <VideoGenerator />}
      </div>
    </div>
  );
};

const VideoTranslator = () => {
  const [file, setFile] = useState(null);
  const [transMode, setTransMode] = useState('subtitle'); // 'subtitle' or 'dubbing'
  const [gender, setGender] = useState('female');
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      // 1GB check (1GB = 1024 * 1024 * 1024 bytes)
      if (selectedFile.size > 1024 * 1024 * 1024) {
        alert("Video file သည် 1GB ထက် မကျော်လွန်ရပါ။");
        return;
      }
      setFile(selectedFile);
    }
  };

  const startProcessing = () => {
    if (!file) return;
    setProcessing(true);
    setProgress(0);

    // Mock processing simulation
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setProcessing(false);
          return 100;
        }
        return prev + 5;
      });
    }, 200);
  };

  return (
    <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
      <div className="p-6 border-b border-slate-700">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Subtitles className="text-indigo-400" />
          Video ဘာသာပြန်စနစ်
        </h2>
        <p className="text-slate-400 text-sm mt-1">Video များကို မြန်မာစာတန်းထိုး (သို့) အသံဖြင့် ဘာသာပြန်ဆိုပါ။</p>
      </div>

      <div className="p-6 space-y-6">
        {/* File Upload */}
        <div 
          onClick={() => fileInputRef.current?.click()}
          className={`border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center cursor-pointer transition-colors ${file ? 'border-green-500/50 bg-green-500/10' : 'border-slate-600 hover:border-indigo-400 hover:bg-slate-700/50'}`}
        >
          <input 
            type="file" 
            accept="video/*" 
            className="hidden" 
            ref={fileInputRef}
            onChange={handleFileChange}
          />
          {file ? (
             <div className="text-center">
                <CheckCircle className="w-12 h-12 text-green-400 mx-auto mb-3" />
                <p className="font-medium text-white">{file.name}</p>
                <p className="text-sm text-slate-400">{(file.size / (1024 * 1024)).toFixed(2)} MB</p>
             </div>
          ) : (
            <div className="text-center">
              <Upload className="w-12 h-12 text-slate-400 mx-auto mb-3" />
              <p className="font-medium text-white">Video File တင်ရန် နှိပ်ပါ</p>
              <p className="text-xs text-slate-500 mt-1">Maximum Size: 1GB</p>
            </div>
          )}
        </div>

        {/* Controls */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">ဘာသာပြန်ပုံစံ ရွေးချယ်ပါ</label>
            <div className="flex bg-slate-900 rounded-lg p-1">
              <button 
                onClick={() => setTransMode('subtitle')}
                className={`flex-1 py-2 rounded-md text-sm font-medium transition-colors ${transMode === 'subtitle' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'}`}
              >
                စာတန်းထိုး (Subtitle)
              </button>
              <button 
                onClick={() => setTransMode('dubbing')}
                className={`flex-1 py-2 rounded-md text-sm font-medium transition-colors ${transMode === 'dubbing' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'}`}
              >
                အသံနောက်ခံ (Dubbing)
              </button>
            </div>
            {transMode === 'subtitle' && (
              <p className="text-xs text-slate-500 mt-2 flex items-center gap-1">
                <AlertCircle size={12} />
                မူရင်းဘာသာစကားကို အလိုအလျောက်သိရှိပြီး မြန်မာလိုစာတန်းထိုးပေးပါမည်။
              </p>
            )}
          </div>

          {transMode === 'dubbing' && (
            <div className="animate-in fade-in slide-in-from-top-2">
              <label className="block text-sm font-medium text-slate-300 mb-2">Narrator Voice (Gender)</label>
              <div className="flex gap-4">
                <label className={`flex-1 cursor-pointer border rounded-lg p-3 flex items-center gap-3 transition-colors ${gender === 'male' ? 'border-indigo-500 bg-indigo-500/10' : 'border-slate-600 bg-slate-700/50'}`}>
                  <input type="radio" name="gender" value="male" checked={gender === 'male'} onChange={() => setGender('male')} className="hidden" />
                  <Mic className="text-indigo-400" size={20} />
                  <span className="text-sm font-medium">မြန်မာ (ကျား)</span>
                </label>
                <label className={`flex-1 cursor-pointer border rounded-lg p-3 flex items-center gap-3 transition-colors ${gender === 'female' ? 'border-pink-500 bg-pink-500/10' : 'border-slate-600 bg-slate-700/50'}`}>
                  <input type="radio" name="gender" value="female" checked={gender === 'female'} onChange={() => setGender('female')} className="hidden" />
                  <Mic className="text-pink-400" size={20} />
                  <span className="text-sm font-medium">မြန်မာ (မ)</span>
                </label>
              </div>
            </div>
          )}
        </div>

        {/* Action Button */}
        <button 
          disabled={!file || processing}
          onClick={startProcessing}
          className={`w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 shadow-lg transition-all ${
            !file || processing 
              ? 'bg-slate-700 text-slate-500 cursor-not-allowed' 
              : 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:shadow-indigo-500/25 hover:scale-[1.01]'
          }`}
        >
          {processing ? 'ဆောင်ရွက်နေပါသည်...' : 'လုပ်ငန်းစတင်ရန်'}
        </button>

        {/* Progress UI */}
        {(processing || progress === 100) && (
          <div className="mt-4 bg-slate-900 rounded-lg p-4 border border-slate-700">
             <div className="flex justify-between text-sm mb-2">
               <span className="text-slate-300">Status</span>
               <span className="text-indigo-400">{progress === 100 ? 'ပြီးဆုံးပါပြီ' : 'Analyzing & Translating...'}</span>
             </div>
             <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
               <div className="h-full bg-indigo-500 transition-all duration-300" style={{ width: `${progress}%` }}></div>
             </div>
             {progress === 100 && (
                <div className="mt-4 flex gap-3">
                  <button className="flex-1 bg-green-600 hover:bg-green-500 text-white py-2 rounded-lg text-sm font-medium flex items-center justify-center gap-2">
                    <Download size={16} /> Download Video
                  </button>
                </div>
             )}
          </div>
        )}
      </div>
    </div>
  );
};

const VideoGenerator = () => {
  const [prompt, setPrompt] = useState('');
  const [duration, setDuration] = useState(10);
  const [theme, setTheme] = useState('cinematic');
  const [generating, setGenerating] = useState(false);

  const handleGenerate = () => {
    if(!prompt) return;
    setGenerating(true);
    setTimeout(() => setGenerating(false), 3000); // Mock
  };

  return (
    <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
      <div className="p-6 border-b border-slate-700">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Wand2 className="text-purple-400" />
          AI Video ဖန်တီးမှု
        </h2>
        <p className="text-slate-400 text-sm mt-1">စာသားမှတဆင့် Realistic Video များကို AI ဖြင့်ဖန်တီးပါ။</p>
      </div>

      <div className="p-6 space-y-6">
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">ပါ၀င်စေလိုသည့် အကြောင်းအရာ (Prompt)</label>
          <textarea 
            rows={3}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="ဥပမာ - ရန်ကုန်မြို့၏ ညနေခင်း ရှုခင်း၊ ရွှေတိဂုံဘုရား နောက်ခံဖြင့်..."
            className="w-full bg-slate-900 border border-slate-600 rounded-lg p-3 text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">ကြာချိန် (Seconds)</label>
            <div className="flex items-center gap-4">
              <input 
                type="range" 
                min="5" 
                max="30" 
                step="5"
                value={duration} 
                onChange={(e) => setDuration(e.target.value)}
                className="flex-1 h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-purple-500"
              />
              <span className="bg-slate-700 px-3 py-1 rounded text-sm font-mono text-white min-w-[3rem] text-center">{duration}s</span>
            </div>
            <p className="text-xs text-slate-500 mt-2">Quality ကောင်းမွန်ရန် အများဆုံး 30 seconds သာ ခွင့်ပြုထားသည်။</p>
          </div>

          <div>
             <label className="block text-sm font-medium text-slate-300 mb-2">Theme Style</label>
             <select 
               value={theme}
               onChange={(e) => setTheme(e.target.value)}
               className="w-full bg-slate-900 border border-slate-600 rounded-lg p-2.5 text-white focus:ring-2 focus:ring-purple-500 outline-none"
             >
               <option value="cinematic">Cinematic (ရုပ်ရှင်ဆန်ဆန်)</option>
               <option value="realistic">Realistic (အပြင်အတိုင်း)</option>
               <option value="anime">Anime Style</option>
               <option value="vintage">Vintage (ခေတ်ဟောင်း)</option>
             </select>
          </div>
        </div>

        <button 
          onClick={handleGenerate}
          disabled={generating || !prompt}
          className={`w-full py-3 rounded-lg font-bold flex items-center justify-center gap-2 transition-all ${
            generating || !prompt
            ? 'bg-slate-700 text-slate-500'
            : 'bg-purple-600 hover:bg-purple-500 text-white shadow-lg shadow-purple-500/20'
          }`}
        >
          {generating ? <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div> : <Play size={18} fill="currentColor" />}
          {generating ? 'ဖန်တီးနေပါသည်...' : 'Video ဖန်တီးပါ'}
        </button>

        {/* Mock Result Area */}
        <div className="border border-slate-700 rounded-xl bg-slate-900/50 min-h-[200px] flex items-center justify-center relative overflow-hidden group">
          {generating ? (
             <div className="text-center p-8">
               <Wand2 className="w-10 h-10 text-purple-500 mx-auto mb-3 animate-pulse" />
               <p className="text-slate-400">AI is crafting your video...</p>
             </div>
          ) : (
            <div className="text-center p-8 opacity-50">
              <p className="text-slate-500">Video Preview will appear here</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// --- 2. Image Studio Component ---
const ImageStudio = ({ apiKey }) => {
  const [prompt, setPrompt] = useState('');
  const [imageType, setImageType] = useState('standard'); // 'standard' or 'price_list'
  const [priceItems, setPriceItems] = useState([{ item: '', price: '' }]);
  const [loading, setLoading] = useState(false);
  const [generatedImage, setGeneratedImage] = useState(null);

  const addPriceItem = () => {
    setPriceItems([...priceItems, { item: '', price: '' }]);
  };

  const removePriceItem = (index) => {
    const newItems = priceItems.filter((_, i) => i !== index);
    setPriceItems(newItems);
  };

  const updatePriceItem = (index, field, value) => {
    const newItems = [...priceItems];
    newItems[index][field] = value;
    setPriceItems(newItems);
  };

  const handleGenerate = async () => {
    setLoading(true);
    setGeneratedImage(null);

    // Construct the prompt based on type
    let finalPrompt = prompt;
    if (imageType === 'price_list') {
      const listText = priceItems.map(p => `${p.item}: ${p.price}`).join(', ');
      finalPrompt = `Create a high quality, creative price list menu or flyer design. 
      Theme/Context: ${prompt}. 
      The list content MUST include these items: ${listText}. 
      Make it visually appealing, legible text, marketing style.`;
    } else {
        finalPrompt = `${prompt}. High quality, creative, photorealistic or artistic as appropriate.`;
    }

    try {
      // API CALL using Nano Banana (fallback model logic handled by system prompt, 
      // but here we call the endpoint as instructed for standard generation)
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=${apiKey}`, // API Key injected by environment
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            instances: [{ prompt: finalPrompt }],
            parameters: { sampleCount: 1 }
          })
        }
      );
      
      if (!response.ok) {
        throw new Error(`API Error: ${response.status}`);
      }

      const data = await response.json();
      if (data.predictions && data.predictions[0]?.bytesBase64Encoded) {
        setGeneratedImage(`data:image/png;base64,${data.predictions[0].bytesBase64Encoded}`);
      } else {
          // Fallback simulation if API key is missing in this view
          console.error("Image gen failed or no key", data);
          alert("Image generation failed. Please try again.");
      }
    } catch (e) {
      console.error(e);
      alert("Error generating image: " + e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-5 space-y-6">
        <div className="bg-slate-800 rounded-xl border border-slate-700 p-6">
            <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <ImageIcon className="text-pink-400" />
                Image ဖန်တီးရန်
            </h2>
            
            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Image Type</label>
                    <select 
                        value={imageType} 
                        onChange={(e) => setImageType(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-600 rounded-lg p-3 text-white focus:ring-2 focus:ring-pink-500 outline-none"
                    >
                        <option value="standard">Standard Creative Image</option>
                        <option value="price_list">Price List / Menu Card</option>
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                        {imageType === 'price_list' ? 'Theme & Design Style' : 'Image Prompt'}
                    </label>
                    <textarea 
                        rows={3}
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        placeholder={imageType === 'price_list' ? "ကော်ဖီဆိုင်အတွက် Vintage ဒီဇိုင်း..." : "တိမ်ပင်လယ်ပေါ်က ရွှေရောင်နန်းတော်..."}
                        className="w-full bg-slate-900 border border-slate-600 rounded-lg p-3 text-white focus:ring-2 focus:ring-pink-500 outline-none"
                    />
                </div>

                {imageType === 'price_list' && (
                    <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700">
                        <div className="flex justify-between items-center mb-3">
                            <label className="text-sm font-medium text-slate-300">ဈေးနှုန်းစာရင်း (Data)</label>
                        </div>
                        <div className="space-y-2 max-h-48 overflow-y-auto pr-1 custom-scrollbar">
                            {priceItems.map((item, idx) => (
                                <div key={idx} className="flex gap-2">
                                    <input 
                                        type="text" 
                                        placeholder="Item (e.g. Latte)" 
                                        value={item.item}
                                        onChange={(e) => updatePriceItem(idx, 'item', e.target.value)}
                                        className="flex-1 bg-slate-800 border border-slate-600 rounded px-2 py-1 text-sm text-white focus:border-pink-500 outline-none"
                                    />
                                    <input 
                                        type="text" 
                                        placeholder="Price" 
                                        value={item.price}
                                        onChange={(e) => updatePriceItem(idx, 'price', e.target.value)}
                                        className="w-24 bg-slate-800 border border-slate-600 rounded px-2 py-1 text-sm text-white focus:border-pink-500 outline-none"
                                    />
                                    {priceItems.length > 1 && (
                                        <button onClick={() => removePriceItem(idx)} className="text-slate-500 hover:text-red-400">
                                            <Trash2 size={16} />
                                        </button>
                                    )}
                                </div>
                            ))}
                        </div>
                        <button onClick={addPriceItem} className="mt-3 text-xs flex items-center gap-1 text-pink-400 hover:text-pink-300 font-medium">
                            <Plus size={14} /> Add New Item
                        </button>
                    </div>
                )}

                <button 
                    onClick={handleGenerate}
                    disabled={loading || !prompt}
                    className={`w-full py-3 rounded-lg font-bold flex items-center justify-center gap-2 transition-all ${
                        loading || !prompt
                        ? 'bg-slate-700 text-slate-500'
                        : 'bg-pink-600 hover:bg-pink-500 text-white shadow-lg shadow-pink-500/20'
                    }`}
                >
                    {loading ? <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div> : <Wand2 size={18} />}
                    {loading ? 'Generating...' : 'ပုံဖန်တီးပါ (Generate)'}
                </button>
            </div>
        </div>
      </div>

      <div className="lg:col-span-7">
        <div className="h-full bg-slate-800 rounded-xl border border-slate-700 p-6 flex flex-col">
            <h3 className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-4">Result Canvas</h3>
            <div className="flex-1 bg-slate-900 rounded-lg flex items-center justify-center overflow-hidden border border-slate-700/50 min-h-[400px]">
                {loading ? (
                    <div className="text-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-500 mx-auto mb-4"></div>
                        <p className="text-slate-400 animate-pulse">Using Nano Banana Engine...</p>
                    </div>
                ) : generatedImage ? (
                    <img src={generatedImage} alt="Generated Content" className="max-w-full max-h-full object-contain shadow-2xl rounded-lg" />
                ) : (
                    <div className="text-center text-slate-600">
                        <ImageIcon className="w-16 h-16 mx-auto mb-2 opacity-20" />
                        <p>ပုံရိပ် မဖန်တီးရသေးပါ</p>
                    </div>
                )}
            </div>
            {generatedImage && (
                 <div className="mt-4 flex justify-end">
                    <a href={generatedImage} download="generated-content.png" className="bg-slate-700 hover:bg-slate-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm transition-colors">
                        <Download size={16} /> Download
                    </a>
                 </div>
            )}
        </div>
      </div>
    </div>
  );
};

// --- 3. Text Studio Component ---
const TextStudio = ({ apiKey }) => {
  const [topic, setTopic] = useState('');
  const [priceData, setPriceData] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState('');

  const handleGenerate = async () => {
    setLoading(true);
    const fullPrompt = `
      Write a compelling Facebook marketing post in Burmese language.
      Topic: ${topic}
      
      Here is the price data (Please format this clearly and simply in the content using bullet points or a nice list style):
      ${priceData}

      Tone: Engaging, Friendly, Professional.
      Goal: Sales conversion.
    `;

    try {
        const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`,
            {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                contents: [{ parts: [{ text: fullPrompt }] }]
              })
            }
        );
        if (!response.ok) {
           throw new Error(`API Error: ${response.status}`);
        }

        const data = await response.json();
        const text = data.candidates?.[0]?.content?.parts?.[0]?.text || "Failed to generate text.";
        setResult(text);
    } catch (e) {
        setResult("Error generating content: " + e.message);
    } finally {
        setLoading(false);
    }
  };

  const copyToClipboard = () => {
      navigator.clipboard.writeText(result);
      alert("Copied to clipboard!");
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
       <div className="bg-slate-800 rounded-xl border border-slate-700 p-6 space-y-6">
          <div className="border-b border-slate-700 pb-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <FileText className="text-blue-400" />
                Marketing Content ရေးရန်
            </h2>
            <p className="text-slate-400 text-sm mt-1">ဈေးနှုန်းများကို ရှင်းလင်းစွာထည့်သွင်းပြီး အရောင်း Post ကောင်းတစ်ခုရေးပါ။</p>
          </div>

          <div>
             <label className="block text-sm font-medium text-slate-300 mb-2">အကြောင်းအရာ (Topic)</label>
             <textarea 
               value={topic}
               onChange={(e) => setTopic(e.target.value)}
               className="w-full bg-slate-900 border border-slate-600 rounded-lg p-3 text-white focus:ring-2 focus:ring-blue-500 outline-none"
               placeholder="ဥပမာ - ရာသီစာ ဒူးရင်းသီး အထူး Promotion..."
               rows={3}
             />
          </div>

          <div>
             <label className="block text-sm font-medium text-slate-300 mb-2">ဈေးနှုန်းအချက်အလက်များ (Price Data)</label>
             <textarea 
               value={priceData}
               onChange={(e) => setPriceData(e.target.value)}
               className="w-full bg-slate-900 border border-slate-600 rounded-lg p-3 text-white focus:ring-2 focus:ring-blue-500 outline-none font-mono text-sm"
               placeholder={"ဥပမာ -\nA grade - 15000 Ks\nB grade - 10000 Ks\nDelivery Free"}
               rows={5}
             />
          </div>

          <button 
            onClick={handleGenerate}
            disabled={loading || !topic}
            className={`w-full py-3 rounded-lg font-bold flex items-center justify-center gap-2 transition-all ${
                loading || !topic
                ? 'bg-slate-700 text-slate-500'
                : 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-500/20'
            }`}
          >
             {loading ? 'ရေးသားနေပါသည်...' : 'Content ဖန်တီးပါ'}
          </button>
       </div>

       <div className="bg-slate-800 rounded-xl border border-slate-700 p-6 flex flex-col h-full">
           <div className="flex justify-between items-center mb-4">
              <h3 className="text-slate-400 text-xs font-bold uppercase tracking-wider">Generated Content</h3>
              {result && (
                  <button onClick={copyToClipboard} className="text-slate-400 hover:text-white flex items-center gap-1 text-xs bg-slate-700 px-2 py-1 rounded">
                      <Copy size={12} /> Copy
                  </button>
              )}
           </div>
           
           <div className="flex-1 bg-slate-900 rounded-lg p-4 text-slate-300 whitespace-pre-wrap leading-relaxed border border-slate-700/50 overflow-y-auto max-h-[500px]">
               {loading ? (
                   <div className="space-y-3 animate-pulse">
                       <div className="h-4 bg-slate-700 rounded w-3/4"></div>
                       <div className="h-4 bg-slate-700 rounded w-1/2"></div>
                       <div className="h-4 bg-slate-700 rounded w-5/6"></div>
                   </div>
               ) : result ? (
                   result
               ) : (
                   <span className="text-slate-600 italic">ရလဒ် ဤနေရာတွင် ပေါ်လာပါမည်...</span>
               )}
           </div>
       </div>
    </div>
  );
};

export default ContentForge;
