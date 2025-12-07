'use client';

import { useState, useRef } from 'react';
import ImageUploader from './components/ImageUploader';
import VideoPreview from './components/VideoPreview';
import EffectSelector from './components/EffectSelector';

export default function Home() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedEffect, setSelectedEffect] = useState<string>('zoom');
  const [duration, setDuration] = useState<number>(3);
  const [isGenerating, setIsGenerating] = useState(false);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleImageUpload = (imageUrl: string) => {
    setSelectedImage(imageUrl);
    setVideoUrl(null);
  };

  const generateVideo = async () => {
    if (!selectedImage || !canvasRef.current) return;

    setIsGenerating(true);
    setVideoUrl(null);

    try {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const img = new Image();
      img.crossOrigin = 'anonymous';

      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = reject;
        img.src = selectedImage;
      });

      canvas.width = 1920;
      canvas.height = 1080;

      const fps = 30;
      const totalFrames = duration * fps;
      const stream = canvas.captureStream(fps);
      const mediaRecorder = new MediaRecorder(stream, {
        mimeType: 'video/webm;codecs=vp9',
        videoBitsPerSecond: 5000000,
      });

      const chunks: Blob[] = [];
      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          chunks.push(e.data);
        }
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunks, { type: 'video/webm' });
        const url = URL.createObjectURL(blob);
        setVideoUrl(url);
        setIsGenerating(false);
      };

      mediaRecorder.start();

      const imgAspect = img.width / img.height;
      const canvasAspect = canvas.width / canvas.height;
      let drawWidth, drawHeight, drawX, drawY;

      if (imgAspect > canvasAspect) {
        drawHeight = canvas.height;
        drawWidth = drawHeight * imgAspect;
        drawX = (canvas.width - drawWidth) / 2;
        drawY = 0;
      } else {
        drawWidth = canvas.width;
        drawHeight = drawWidth / imgAspect;
        drawX = 0;
        drawY = (canvas.height - drawHeight) / 2;
      }

      for (let frame = 0; frame < totalFrames; frame++) {
        const progress = frame / totalFrames;

        ctx.fillStyle = '#000000';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.save();

        switch (selectedEffect) {
          case 'zoom':
            const scale = 1 + progress * 0.3;
            ctx.translate(canvas.width / 2, canvas.height / 2);
            ctx.scale(scale, scale);
            ctx.translate(-canvas.width / 2, -canvas.height / 2);
            break;

          case 'pan-right':
            const panX = -progress * drawWidth * 0.2;
            ctx.translate(panX, 0);
            break;

          case 'pan-left':
            const panLeftX = progress * drawWidth * 0.2;
            ctx.translate(panLeftX, 0);
            break;

          case 'fade':
            ctx.globalAlpha = Math.min(1, progress * 3);
            break;

          case 'rotate':
            const rotation = progress * Math.PI * 2;
            ctx.translate(canvas.width / 2, canvas.height / 2);
            ctx.rotate(rotation);
            ctx.translate(-canvas.width / 2, -canvas.height / 2);
            break;

          case 'slide-up':
            const slideY = canvas.height * (1 - progress);
            ctx.translate(0, slideY);
            break;

          case 'ken-burns':
            const kbScale = 1 + progress * 0.2;
            const kbPan = -progress * drawWidth * 0.1;
            ctx.translate(canvas.width / 2, canvas.height / 2);
            ctx.scale(kbScale, kbScale);
            ctx.translate(-canvas.width / 2 + kbPan, -canvas.height / 2);
            break;
        }

        ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight);
        ctx.restore();

        await new Promise(resolve => setTimeout(resolve, 1000 / fps));
      }

      mediaRecorder.stop();
    } catch (error) {
      console.error('Error generating video:', error);
      setIsGenerating(false);
    }
  };

  return (
    <main className="min-h-screen p-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-6xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600">
            Image to Video
          </h1>
          <p className="text-gray-300 text-xl">
            Transform your images into stunning animated videos
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
              <h2 className="text-2xl font-semibold mb-4 text-purple-300">Upload Image</h2>
              <ImageUploader onImageUpload={handleImageUpload} />
            </div>

            {selectedImage && (
              <>
                <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
                  <h2 className="text-2xl font-semibold mb-4 text-purple-300">Select Effect</h2>
                  <EffectSelector
                    selectedEffect={selectedEffect}
                    onEffectChange={setSelectedEffect}
                  />
                </div>

                <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
                  <h2 className="text-2xl font-semibold mb-4 text-purple-300">Duration</h2>
                  <div className="flex items-center gap-4">
                    <input
                      type="range"
                      min="1"
                      max="10"
                      value={duration}
                      onChange={(e) => setDuration(Number(e.target.value))}
                      className="flex-1 h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-purple-500"
                    />
                    <span className="text-xl font-semibold text-purple-300 min-w-[4rem]">
                      {duration}s
                    </span>
                  </div>
                </div>

                <button
                  onClick={generateVideo}
                  disabled={isGenerating}
                  className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:from-gray-600 disabled:to-gray-600 text-white font-semibold py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 disabled:scale-100 disabled:cursor-not-allowed shadow-lg"
                >
                  {isGenerating ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                          fill="none"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                      </svg>
                      Generating Video...
                    </span>
                  ) : (
                    '🎬 Generate Video'
                  )}
                </button>
              </>
            )}
          </div>

          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
            <h2 className="text-2xl font-semibold mb-4 text-purple-300">Preview</h2>
            <VideoPreview
              imageUrl={selectedImage}
              videoUrl={videoUrl}
              isGenerating={isGenerating}
            />
          </div>
        </div>

        <canvas ref={canvasRef} className="hidden" />
      </div>
    </main>
  );
}
