'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages, type ImagePlaceholder } from '@/lib/placeholder-images';
import { ScanFace, UserCheck } from 'lucide-react';
import { Skeleton } from '../ui/skeleton';

type CameraFeedProps = {
  onRecognize: () => void;
  isRecognized: boolean;
};

export default function CameraFeed({ onRecognize, isRecognized }: CameraFeedProps) {
  const [cameraFeedImage, setCameraFeedImage] = useState<ImagePlaceholder | undefined>(undefined);

  useEffect(() => {
    setCameraFeedImage(PlaceHolderImages.find((img) => img.id === 'canteen-camera-feed'));
  }, []);

  return (
    <Card className="overflow-hidden shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
          <ScanFace className="text-primary" />
          Facial Recognition
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="aspect-[4/3] rounded-md overflow-hidden border-2 border-dashed relative bg-muted">
          {cameraFeedImage ? (
            <Image
              src={cameraFeedImage.imageUrl}
              alt={cameraFeedImage.description}
              data-ai-hint={cameraFeedImage.imageHint}
              fill
              className="object-cover"
            />
          ) : (
            <Skeleton className="w-full h-full" />
          )}
          <div className="absolute inset-0 bg-primary/10" />
          {isRecognized && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-background/80 backdrop-blur-sm animate-in fade-in duration-500">
               <UserCheck className="w-24 h-24 text-primary animate-pulse" />
               <p className="mt-4 text-lg font-semibold text-foreground">Employee Recognized</p>
            </div>
          )}
        </div>
      </CardContent>
      <CardFooter>
        <Button
          onClick={onRecognize}
          disabled={isRecognized}
          className="w-full bg-primary hover:bg-primary/90"
        >
          <ScanFace className="mr-2 h-4 w-4" />
          {isRecognized ? 'Scan Complete' : 'Scan Face to Begin'}
        </Button>
      </CardFooter>
    </Card>
  );
}
