import { useState, useRef, useEffect } from 'react';
import SimplePeer, { Instance } from 'simple-peer';
import { Socket } from 'socket.io-client';
import { useMeetingStore } from '../store/meetingStore';

interface PeerData {
    peerId: string;
    peer: Instance;
    stream?: MediaStream;
    name?: string;
}

export const useWebRTC = (socket: Socket, roomId: string, localStream: MediaStream | null) => {
    const [peers, setPeers] = useState<PeerData[]>([]);
    const peersRef = useRef<PeerData[]>([]);
    const localStreamRef = useRef<MediaStream | null>(null);
    const { addParticipant, removeParticipant } = useMeetingStore();

    // Helper to keep state and ref in sync
    const updatePeers = (newPeers: PeerData[]) => {
        peersRef.current = newPeers;
        setPeers(newPeers);
    };

    // Handle stream changes (Screen Share toggle)
    useEffect(() => {
        const oldStream = localStreamRef.current;
        const newStream = localStream;

        if (oldStream && newStream && oldStream !== newStream) {
            const oldVideoTrack = oldStream.getVideoTracks()[0];
            const newVideoTrack = newStream.getVideoTracks()[0];

            if (oldVideoTrack && newVideoTrack) {
                peersRef.current.forEach(({ peer }) => {
                    // Replace video track for all connected peers
                    // Note: simple-peer replaceTrack signature: (oldTrack, newTrack, stream)
                    if (!peer.destroyed) {
                        peer.replaceTrack(oldVideoTrack, newVideoTrack, oldStream);
                    }
                });
            }
        }

        // Update ref for next change
        localStreamRef.current = newStream;

    }, [localStream]);

    // Initial setup (run once on mount mostly, depends on socket/room)
    useEffect(() => {
        if (!socket || !roomId) return;

        // Only set stream ref initially if empty
        if (!localStreamRef.current && localStream) {
            localStreamRef.current = localStream;
        }

        // Handle when a new user joins
        socket.on('user-joined', ({ participant }: { participant: any }) => {
            const peerId = participant.socketId;
            const participantName = participant.name || 'User';

            addParticipant({ id: peerId, name: participantName });

            const peer = createPeer(peerId, socket.id!, localStreamRef.current); // Use current ref

            const newPeerData: PeerData = {
                peerId,
                peer,
                name: participantName
            };

            updatePeers([...peersRef.current, newPeerData]);
        });

        // Handle receiving a signal
        socket.on('receiving-signal', ({ signal, callerId }: { signal: any, callerId: string }) => {
            const item = peersRef.current.find(p => p.peerId === callerId);
            if (item) {
                item.peer.signal(signal);
            } else {
                const peer = addPeer(signal, callerId, localStreamRef.current); // Use current ref

                const newPeerData: PeerData = {
                    peerId: callerId,
                    peer
                };

                addParticipant({ id: callerId, name: 'Remote User' });
                updatePeers([...peersRef.current, newPeerData]);
            }
        });

        socket.on('user-left', ({ socketId }: { socketId: string }) => {
            removeParticipant(socketId);
            const peerObj = peersRef.current.find(p => p.peerId === socketId);
            if (peerObj) {
                peerObj.peer.destroy();
            }
            const newPeers = peersRef.current.filter(p => p.peerId !== socketId);
            updatePeers(newPeers);
        });

        return () => {
            socket.off('user-joined');
            socket.off('receiving-signal');
            socket.off('user-left');
        };
    }, [socket, roomId, addParticipant, removeParticipant]); // Removed localStream from dep array to avoid re-running join logic

    function createPeer(userToSignal: string, callerId: string, stream: MediaStream | null) {
        const peer = new SimplePeer({
            initiator: true,
            trickle: false,
            stream: stream || undefined,
        });

        peer.on('signal', (signal) => {
            socket.emit('signal', { target: userToSignal, callerId, signal });
        });

        peer.on('stream', (remoteStream) => {
            const updatedPeers = peersRef.current.map(p => {
                if (p.peerId === userToSignal) {
                    return { ...p, stream: remoteStream };
                }
                return p;
            });
            updatePeers(updatedPeers);
        });

        return peer;
    }

    function addPeer(incomingSignal: any, callerId: string, stream: MediaStream | null) {
        const peer = new SimplePeer({
            initiator: false,
            trickle: false,
            stream: stream || undefined,
        });

        peer.on('signal', (signal) => {
            socket.emit('signal', { target: callerId, callerId: socket.id!, signal });
        });

        peer.on('stream', (remoteStream) => {
            const updatedPeers = peersRef.current.map(p => {
                if (p.peerId === callerId) {
                    return { ...p, stream: remoteStream };
                }
                return p;
            });
            updatePeers(updatedPeers);
        });

        peer.signal(incomingSignal);

        return peer;
    }

    return { peers };
};
