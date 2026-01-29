import { VideoTile } from './VideoTile';
import { cn } from '../../lib/utils'; // Assuming you have utils

interface PeerData {
    peerId: string;
    // peer: Instance; // Not needed for rendering
    stream?: MediaStream;
    name?: string; // Add this if we have names
}

interface VideoGridProps {
    localStream: MediaStream | null;
    peers: PeerData[];
    localName?: string;
}

export const VideoGrid = ({ localStream, peers, localName }: VideoGridProps) => {
    const totalUsers = 1 + peers.length;

    // Calculate grid columns based on user count
    const getGridCols = () => {
        if (totalUsers === 1) return 'grid-cols-1';
        if (totalUsers === 2) return 'grid-cols-2';
        if (totalUsers <= 4) return 'grid-cols-2 md:grid-cols-2';
        if (totalUsers <= 6) return 'grid-cols-2 md:grid-cols-3';
        return 'grid-cols-3 md:grid-cols-4';
    };

    return (
        <div className={cn(
            "grid gap-4 w-full h-full p-4 overflow-hidden auto-rows-fr",
            getGridCols()
        )}>
            <VideoTile
                stream={localStream || undefined}
                isLocal
                name={localName || "You"}
                // We'll hook up audio/video state later properly from props
                isAudioOn={true}
                isVideoOn={!!localStream}
            />
            {peers.map((peer) => (
                <VideoTile
                    key={peer.peerId}
                    stream={peer.stream}
                    name={peer.name || `User ${peer.peerId.slice(0, 4)}`}
                    // Remote states would come from socket updates
                    isAudioOn={true}
                    isVideoOn={!!peer.stream}
                />
            ))}
        </div>
    );
};
