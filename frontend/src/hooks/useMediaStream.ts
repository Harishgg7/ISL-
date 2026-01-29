import { useState, useEffect, useCallback } from 'react';
import { useToast } from '../components/ui/use-toast';

export const useMediaStream = () => {
    const [stream, setStream] = useState<MediaStream | null>(null);
    const [originalCamStream, setOriginalCamStream] = useState<MediaStream | null>(null);
    const [isScreenSharing, setIsScreenSharing] = useState(false);

    // Track states
    const [isAudioOn, setIsAudioOn] = useState(true);
    const [isVideoOn, setIsVideoOn] = useState(true);

    const { addToast } = useToast();

    // Initialize camera on mount
    useEffect(() => {
        const initStream = async () => {
            try {
                const currentStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
                setStream(currentStream);
                setOriginalCamStream(currentStream);
            } catch (err) {
                console.error("Error accessing media devices:", err);
                addToast("Could not access camera/microphone. Please check permissions.", "error");
            }
        };
        initStream();

        return () => {
            // Cleanup on unmount
            if (stream) {
                stream.getTracks().forEach(track => track.stop());
            }
        };
    }, []);

    const toggleAudio = () => {
        if (stream) {
            stream.getAudioTracks().forEach(track => {
                track.enabled = !track.enabled;
            });
            setIsAudioOn(!isAudioOn);
        }
    };

    const toggleVideo = () => {
        if (stream) {
            stream.getVideoTracks().forEach(track => {
                track.enabled = !track.enabled;
            });
            setIsVideoOn(!isVideoOn);
        }
    };

    const startScreenShare = async () => {
        try {
            const screenStream = await navigator.mediaDevices.getDisplayMedia({ video: true });

            // Keep original audio track from camera (screen share usually has no audio or system audio)
            // We want to keep talking while sharing.
            const audioTrack = stream?.getAudioTracks()[0];
            if (audioTrack) {
                screenStream.addTrack(audioTrack);
            }

            setStream(screenStream);
            setIsScreenSharing(true);

            // Handle when user clicks "Stop Sharing" in browser UI
            screenStream.getVideoTracks()[0].onended = () => {
                stopScreenShare();
            };

        } catch (err) {
            console.error("Failed to share screen", err);
            addToast("Failed to start screen share.", "error");
        }
    };

    const stopScreenShare = useCallback(() => {
        if (originalCamStream) {
            // Stop screen share tracks
            if (stream && isScreenSharing) {
                stream.getVideoTracks().forEach(t => t.stop());
            }

            // Restore camera stream
            setStream(originalCamStream);
            setIsScreenSharing(false);
        }
    }, [stream, isScreenSharing, originalCamStream]);

    return {
        stream,
        isAudioOn,
        isVideoOn,
        isScreenSharing,
        toggleAudio,
        toggleVideo,
        startScreenShare,
        stopScreenShare
    };
};
