import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { VideoGrid } from './VideoGrid';
import { ControlBar } from './ControlBar';
import { ChatPanel } from './ChatPanel';
import { ParticipantsList } from './ParticipantsList';
import { useMediaStream } from '../../hooks/useMediaStream';
import { useSocket } from '../../hooks/useSocket';
import { useWebRTC } from '../../hooks/useWebRTC';
import { useUserStore } from '../../store/userStore';
import { useMeetingStore } from '../../store/meetingStore';

export const MeetingRoom = () => {
    const { roomId } = useParams();
    const navigate = useNavigate();
    const socket = useSocket();
    const { userId } = useUserStore();
    const { isChatOpen, isParticipantsOpen } = useMeetingStore();

    // Hooks
    const {
        stream,
        isAudioOn,
        isVideoOn,
        isScreenSharing,
        toggleAudio,
        toggleVideo,
        startScreenShare,
        stopScreenShare
    } = useMediaStream();

    const { peers } = useWebRTC(socket, roomId || '', stream);

    const handleLeave = () => {
        if (stream) {
            stream.getTracks().forEach(track => track.stop());
        }
        // Force socket disconnect to ensure we leave the room on the backend
        socket.disconnect();
        navigate('/');
    };

    const handleToggleScreenShare = () => {
        if (isScreenSharing) {
            stopScreenShare();
        } else {
            startScreenShare();
        }
    };

    useEffect(() => {
        const handleKeyPress = (e: KeyboardEvent) => {
            // Ignore if typing in input
            if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

            switch (e.key.toLowerCase()) {
                case 'm': toggleAudio(); break;
                case 'v': toggleVideo(); break;
            }
        };

        window.addEventListener('keydown', handleKeyPress);
        return () => window.removeEventListener('keydown', handleKeyPress);
    }, [toggleAudio, toggleVideo]);

    useEffect(() => {
        if (!userId || !roomId) {
            navigate('/');
            return;
        }
    }, [userId, roomId, navigate]);

    return (
        <div className="h-screen w-full bg-gray-950 flex flex-col overflow-hidden text-white">
            <div className="flex-1 flex overflow-hidden relative">
                {/* Main Video Area */}
                <div className={`flex-1 flex flex-col p-4 min-w-0 transition-all duration-300 ${isChatOpen || isParticipantsOpen ? 'mr-0' : ''}`}>
                    <VideoGrid
                        localStream={stream}
                        peers={peers}
                        localName={userId || 'You'}
                    />
                </div>

                {/* Side Panels */}
                {(isChatOpen || isParticipantsOpen) && (
                    <div className="w-80 border-l border-gray-800 bg-gray-900 transition-all duration-300">
                        {isChatOpen ? <ChatPanel /> : <ParticipantsList />}
                    </div>
                )}
            </div>

            {/* Bottom Control Bar */}
            <div className="h-20 border-t border-gray-800 bg-gray-900 flex items-center justify-center px-4">
                <ControlBar
                    isAudioOn={isAudioOn}
                    isVideoOn={isVideoOn}
                    toggleAudio={toggleAudio}
                    toggleVideo={toggleVideo}
                    onLeave={handleLeave}
                    isScreenSharing={isScreenSharing}
                    onToggleScreenShare={handleToggleScreenShare}
                />
            </div>
        </div>
    );
};
