import { useEffect, useRef } from 'react';
import { MicOff, User } from 'lucide-react';
import { Card } from '../ui/card';

interface VideoTileProps {
    stream: MediaStream | undefined;
    isLocal?: boolean;
    name?: string;
    isAudioOn?: boolean;
    isVideoOn?: boolean;
}

export const VideoTile = ({ stream, isLocal, name = "User", isAudioOn = true, isVideoOn = true }: VideoTileProps) => {
    const videoRef = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        if (videoRef.current && stream) {
            videoRef.current.srcObject = stream;
        }
    }, [stream]);

    return (
        <Card className="relative h-full w-full overflow-hidden bg-gray-900 border-0 rounded-xl">
            {isVideoOn && stream ? (
                <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    muted={isLocal} // Mute local video to prevent echo
                    className="h-full w-full object-cover transform mirrored" // Mirror local video if needed
                    style={isLocal ? { transform: 'scaleX(-1)' } : {}}
                />
            ) : (
                <div className="absolute inset-0 flex items-center justify-center bg-gray-800">
                    <div className="h-24 w-24 rounded-full bg-gray-700 flex items-center justify-center">
                        <User className="h-12 w-12 text-gray-400" />
                    </div>
                </div>
            )}

            <div className="absolute bottom-4 left-4 bg-black/50 px-3 py-1.5 rounded-lg flex items-center gap-2 backdrop-blur-sm">
                <span className="text-white text-sm font-medium">
                    {name} {isLocal && '(You)'}
                </span>
                {!isAudioOn && <MicOff className="h-4 w-4 text-red-500" />}
            </div>

            {/* Network/Quality Indicator could go here */}
        </Card>
    );
};
