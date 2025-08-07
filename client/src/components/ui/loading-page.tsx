import { useState, useEffect } from "react";

interface LoadingPageProps {
  children: React.ReactNode;
}

export function LoadingPage({ children }: LoadingPageProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Simulate loading progress
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setIsLoading(false), 500);
          return 100;
        }
        return prev + Math.random() * 30;
      });
    }, 200);

    return () => clearInterval(interval);
  }, []);

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-primary-800 to-primary-900 flex flex-col items-center justify-center z-50">
        <div className="text-center">
          {/* Logo */}
          <div className="mb-8">
            <div className="w-16 h-16 bg-white bg-opacity-20 rounded-xl flex items-center justify-center mx-auto mb-4">
              <div className="w-8 h-8 bg-accent-orange rounded-lg"></div>
            </div>
            <h1 className="text-2xl font-bold text-white">MIT Programmer</h1>
            <p className="text-gray-300 text-sm">Mobile App Development</p>
          </div>

          {/* Loading Animation */}
          <div className="mb-6">
            <div className="w-64 h-2 bg-white bg-opacity-20 rounded-full overflow-hidden">
              <div 
                className="h-full bg-accent-orange transition-all duration-300 ease-out"
                style={{ width: `${Math.min(progress, 100)}%` }}
              ></div>
            </div>
          </div>

          {/* Loading Text */}
          <div className="text-white text-sm">
            {progress < 30 && "Initializing..."}
            {progress >= 30 && progress < 60 && "Loading components..."}
            {progress >= 60 && progress < 90 && "Setting up features..."}
            {progress >= 90 && "Almost ready!"}
          </div>

          {/* Animated Dots */}
          <div className="flex justify-center mt-4 space-x-1">
            {[0, 1, 2].map(i => (
              <div
                key={i}
                className="w-2 h-2 bg-accent-orange rounded-full animate-bounce"
                style={{ animationDelay: `${i * 0.2}s` }}
              ></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}