'use client';

import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ScanFace, UserCheck } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { Skeleton } from '../ui/skeleton';

type CameraFeedProps = {
  onRecognize: () => void;
  isRecognized: boolean;
};

export default function CameraFeed({ onRecognize, isRecognized }: CameraFeedProps) {
  const [hasCameraPermission, setHasCameraPermission] = useState(true);
  const [isClient, setIsClient] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isClient) return;

    const getCameraPermission = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        setHasCameraPermission(true);

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (error) {
        console.error('Error accessing camera:', error);
        setHasCameraPermission(false);
        toast({
          variant: 'destructive',
          title: 'Camera Access Denied',
          description: 'Please enable camera permissions in your browser settings to use this app.',
        });
      }
    };

    getCameraPermission();
    
    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
      }
    }
  }, [isClient, toast]);

  return (
    <Card className="overflow-hidden shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
          <ScanFace className="text-primary" />
          Facial Recognition
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="aspect-[4/3] rounded-md overflow-hidden border-2 border-dashed relative bg-muted flex items-center justify-center">
            {!isClient ? (
              <Skeleton className="w-full h-full" />
            ) : (
              <>
                <video ref={videoRef} className="w-full h-full object-cover" autoPlay muted playsInline />
                <div className="absolute inset-0 bg-primary/10" />
                {isRecognized && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-background/80 backdrop-blur-sm animate-in fade-in duration-500">
                    <UserCheck className="w-24 h-24 text-primary animate-pulse" />
                    <p className="mt-4 text-lg font-semibold text-foreground">Employee Recognized</p>
                    </div>
                )}
                {!hasCameraPermission && (
                    <div className="absolute inset-0 flex items-center justify-center bg-background/80">
                        <Alert variant="destructive" className="w-auto">
                            <AlertTitle>Camera Access Required</AlertTitle>
                            <AlertDescription>
                                Please allow camera access to use this feature.
                            </AlertDescription>
                        </Alert>
                    </div>
                )}
              </>
            )}
        </div>
      </CardContent>
      <CardFooter>
        <Button
          onClick={onRecognize}
          disabled={isRecognized || !hasCameraPermission || !isClient}
          className="w-full bg-primary hover:bg-primary/90"
        >
          <ScanFace className="mr-2 h-4 w-4" />
          {isRecognized ? 'Scan Complete' : 'Scan Face to Begin'}
        </Button>
      </CardFooter>
    </Card>
  );
}
