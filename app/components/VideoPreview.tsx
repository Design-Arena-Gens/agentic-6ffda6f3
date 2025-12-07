'use client';

interface VideoPreviewProps {
  imageUrl: string | null;
  videoUrl: string | null;
  isGenerating: boolean;
}

export default function VideoPreview({ imageUrl, videoUrl, isGenerating }: VideoPreviewProps) {
  const handleDownload = () => {
    if (!videoUrl) return;

    const a = document.createElement('a');
    a.href = videoUrl;
    a.download = `image-video-${Date.now()}.webm`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  if (isGenerating) {
    return (
      <div className="flex flex-col items-center justify-center h-96 bg-gray-900/50 rounded-xl border-2 border-gray-700">
        <div className="relative">
          <div className="animate-spin rounded-full h-24 w-24 border-t-4 border-b-4 border-purple-500"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-3xl">🎬</span>
          </div>
        </div>
        <p className="mt-6 text-xl font-medium text-purple-300">Generating your video...</p>
        <p className="text-gray-400 mt-2">This may take a few moments</p>
      </div>
    );
  }

  if (videoUrl) {
    return (
      <div className="space-y-4">
        <div className="relative bg-black rounded-xl overflow-hidden border-2 border-purple-500 shadow-2xl shadow-purple-500/20">
          <video
            src={videoUrl}
            controls
            autoPlay
            loop
            className="w-full"
          />
        </div>
        <button
          onClick={handleDownload}
          className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center gap-2"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
            />
          </svg>
          Download Video
        </button>
      </div>
    );
  }

  if (imageUrl) {
    return (
      <div className="flex items-center justify-center h-96 bg-gray-900/50 rounded-xl border-2 border-gray-700">
        <div className="text-center space-y-4">
          <img
            src={imageUrl}
            alt="Selected"
            className="max-h-64 mx-auto rounded-lg shadow-lg opacity-50"
          />
          <p className="text-gray-400">Configure options and click Generate Video</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center h-96 bg-gray-900/50 rounded-xl border-2 border-dashed border-gray-700">
      <svg
        className="w-24 h-24 text-gray-600 mb-4"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
        />
      </svg>
      <p className="text-gray-400 text-lg">Your video will appear here</p>
      <p className="text-gray-500 text-sm mt-2">Upload an image to get started</p>
    </div>
  );
}
