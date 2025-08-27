import React, { useState, useRef, useEffect } from 'react';
import { Camera, Upload, MessageSquare, Loader, AlertCircle, CheckCircle, Heart, AlertTriangle, Send } from 'lucide-react';
import { groqClient } from '../services/groqClient';

// Define the structure for a single chat message
interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

const CropAnalyzer: React.FC = () => {
  const [textInput, setTextInput] = useState('');
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>('');
  const [analysis, setAnalysis] = useState('');
  const [healthStatus, setHealthStatus] = useState<'healthy' | 'unhealthy' | 'unknown'>('unknown');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  // --- NEW STATE FOR CHAT ---
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [chatInput, setChatInput] = useState('');
  const [isChatLoading, setIsChatLoading] = useState(false);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll chat to the bottom
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [chatHistory]);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedImage(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const convertImageToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const determineHealthStatus = (analysisText: string): 'healthy' | 'unhealthy' | 'unknown' => {
    const lowerText = analysisText.toLowerCase();
    const healthyKeywords = ['healthy', 'good', 'thriving', 'vigorous', 'strong', 'excellent', 'optimal', 'normal'];
    const unhealthyKeywords = ['disease', 'pest', 'damage', 'unhealthy', 'sick', 'infected', 'deficiency', 'stress', 'wilting', 'dying', 'poor'];
    const healthyScore = healthyKeywords.reduce((score, keyword) => score + (lowerText.includes(keyword) ? 1 : 0), 0);
    const unhealthyScore = unhealthyKeywords.reduce((score, keyword) => score + (lowerText.includes(keyword) ? 1 : 0), 0);
    if (unhealthyScore > healthyScore) return 'unhealthy';
    if (healthyScore > unhealthyScore) return 'healthy';
    return 'unknown';
  };

  const handleAnalysis = async () => {
    if (!selectedImage && !textInput.trim()) return;
    
    setIsLoading(true);
    setError('');
    setAnalysis('');
    setHealthStatus('unknown');
    setChatHistory([]); // Reset chat on new analysis

    try {
      let result = '';
      if (selectedImage) {
        const base64Image = await convertImageToBase64(selectedImage);
        const prompt = textInput.trim() || 'Analyze this crop image and provide detailed insights about the plant health, growth stage, and any recommendations. Determine if the crop appears healthy or unhealthy.';
        result = await groqClient.analyzeImage(base64Image, prompt);
      } else {
        result = await groqClient.analyzeText(textInput);
      }
      
      setAnalysis(result);
      setHealthStatus(determineHealthStatus(result));
      // Initialize chat after analysis
      setChatHistory([
        { role: 'assistant', content: "Analysis complete. I've summarized the findings above. What other questions do you have?" }
      ]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Analysis failed');
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleSendMessage = async () => {
    const message = chatInput.trim();
    if (!message || isChatLoading) return;

    const newHistory: ChatMessage[] = [...chatHistory, { role: 'user', content: message }];
    setChatHistory(newHistory);
    setChatInput('');
    setIsChatLoading(true);

    try {
      // We send the original analysis and the full chat history for context
      const context = `Initial analysis: ${analysis}\n\nConversation history:\n${newHistory.map(m => `${m.role}: ${m.content}`).join('\n')}`;
      const response = await groqClient.analyzeText(context);
      
      setChatHistory([...newHistory, { role: 'assistant', content: response }]);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to get response';
      setChatHistory([...newHistory, { role: 'assistant', content: `Sorry, I encountered an error: ${errorMessage}` }]);
    } finally {
      setIsChatLoading(false);
    }
  };

  const resetAnalysis = () => {
    setSelectedImage(null);
    setImagePreview('');
    setTextInput('');
    setAnalysis('');
    setHealthStatus('unknown');
    setError('');
    setChatHistory([]); // Also reset chat
  };

  return (
    <section id="analyze" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">AI Crop Analysis</h2>
          <p className="text-xl text-gray-600">Upload your crop images and get instant AI-powered health insights</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Analysis Input Section (Unchanged) */}
          <div className="lg:col-span-2">
            {/* ... This part is exactly the same as your original code ... */}
            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-2xl font-semibold text-gray-900 mb-6">Upload & Analyze</h3>
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-3">Upload Crop Image</label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-green-400 transition-colors">
                  {imagePreview ? (
                    <div className="space-y-4">
                      <img src={imagePreview} alt="Uploaded crop" className="max-w-full h-64 object-contain mx-auto rounded-lg" />
                      <button onClick={resetAnalysis} className="text-sm text-gray-500 hover:text-gray-700">Remove image</button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <Camera className="h-12 w-12 text-gray-400 mx-auto" />
                      <div>
                        <label htmlFor="image-upload" className="cursor-pointer">
                          <span className="text-green-600 font-semibold hover:text-green-700">Click to upload</span>
                          <span className="text-gray-500"> or drag and drop</span>
                        </label>
                        <input id="image-upload" type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                      </div>
                      <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
                    </div>
                  )}
                </div>
              </div>
              <div className="mb-6">
                <label htmlFor="textInput" className="block text-sm font-medium text-gray-700 mb-3">Additional Questions or Context (Optional)</label>
                <textarea id="textInput" value={textInput} onChange={(e) => setTextInput(e.target.value)} placeholder="e.g., 'What disease might this be?' or 'How can I improve the health of this crop?'" rows={3} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none" />
              </div>
              <button onClick={handleAnalysis} disabled={isLoading || (!selectedImage && !textInput.trim())} className="w-full px-6 py-4 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center space-x-2">
                {isLoading ? <Loader className="h-5 w-5 animate-spin" /> : <Upload className="h-5 w-5" />}
                <span>{isLoading ? 'Analyzing...' : 'Analyze Crop'}</span>
              </button>
              {error && (
                <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center space-x-2">
                  <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0" />
                  <p className="text-red-700">{error}</p>
                </div>
              )}
            </div>
          </div>

          {/* --- CORRECTED Health Status & Results Section --- */}
          <div className="space-y-6">
            {/* Health Status Card - This is now ALWAYS visible */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Crop Health Status</h3>
              <div className="text-center">
                {healthStatus === 'healthy' && (
                  <div className="space-y-3">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto"><Heart className="h-8 w-8 text-green-600" /></div>
                    <div>
                      <p className="text-2xl font-bold text-green-600">Healthy</p>
                      <p className="text-sm text-gray-600">Your crop appears to be in good condition</p>
                    </div>
                  </div>
                )}
                {healthStatus === 'unhealthy' && (
                  <div className="space-y-3">
                    <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto"><AlertTriangle className="h-8 w-8 text-red-600" /></div>
                    <div>
                      <p className="text-2xl font-bold text-red-600">Unhealthy</p>
                      <p className="text-sm text-gray-600">Issues detected that need attention</p>
                    </div>
                  </div>
                )}
                {healthStatus === 'unknown' && (
                  <div className="space-y-3">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto"><MessageSquare className="h-8 w-8 text-gray-400" /></div>
                    <div>
                      <p className="text-2xl font-bold text-gray-400">Awaiting Analysis</p>
                      <p className="text-sm text-gray-600">Upload an image to get started</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Analysis & Chat Section - This ONLY appears if 'analysis' has content */}
            {analysis && (
              <div className="bg-white rounded-2xl shadow-lg border">
                {/* Initial Analysis */}
                <div className="p-6">
                  <div className="flex items-center space-x-2 mb-4">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <h3 className="font-semibold text-gray-900">AI Analysis</h3>
                  </div>
                  <div className="prose prose-sm max-w-none">
                    <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">{analysis}</p>
                  </div>
                </div>
                
                {/* Chat UI */}
                <div className="border-t border-gray-200">
                  {/* Message Display Area */}
                  <div ref={chatContainerRef} className="p-6 h-64 overflow-y-auto space-y-4">
                    {chatHistory.map((msg, index) => (
                      <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-xs md:max-w-md p-3 rounded-lg ${msg.role === 'user' ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-800'}`}>
                          <p className="text-sm">{msg.content}</p>
                        </div>
                      </div>
                    ))}
                    {isChatLoading && (
                      <div className="flex justify-start">
                         <div className="bg-gray-100 text-gray-800 p-3 rounded-lg">
                           <Loader className="h-5 w-5 animate-spin text-gray-500" />
                         </div>
                      </div>
                    )}
                  </div>
                  
                  {/* Message Input Form */}
                  <div className="p-4 border-t border-gray-200 bg-gray-50 rounded-b-2xl">
                    <div className="flex items-center space-x-2">
                      <input type="text" value={chatInput} onChange={(e) => setChatInput(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()} placeholder="Ask a follow-up question..." className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" disabled={isChatLoading} />
                      <button onClick={handleSendMessage} disabled={isChatLoading || !chatInput.trim()} className="p-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed">
                        <Send className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Sample Images for Testing (Unchanged) */}
        <div className="mt-16">
          {/* ... This part is also exactly the same as your original code ... */}
          <h3 className="text-xl font-semibold text-gray-900 mb-6 text-center">Or Try with Sample Images</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              'https://images.pexels.com/photos/1459505/pexels-photo-1459505.jpeg?auto=compress&cs=tinysrgb&w=300',
              'https://images.pexels.com/photos/1458694/pexels-photo-1458694.jpeg?auto=compress&cs=tinysrgb&w=300',
              'https://images.pexels.com/photos/1595104/pexels-photo-1595104.jpeg?auto=compress&cs=tinysrgb&w=300',
              'https://images.pexels.com/photos/1656663/pexels-photo-1656663.jpeg?auto=compress&cs=tinysrgb&w=300',
            ].map((url, index) => (
              <div key={index} className="relative group cursor-pointer" onClick={() => { fetch(url).then(res => res.blob()).then(blob => { const file = new File([blob], `sample-${index + 1}.jpg`, { type: 'image/jpeg' }); setSelectedImage(file); setImagePreview(url); }); }}>
                <img src={url} alt={`Sample crop ${index + 1}`} className="w-full h-32 object-cover rounded-lg shadow-md group-hover:shadow-lg transition-shadow" />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 rounded-lg transition-all flex items-center justify-center">
                  <span className="text-white opacity-0 group-hover:opacity-100 font-semibold">Use This Image</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CropAnalyzer;