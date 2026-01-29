import { Server, Socket } from 'socket.io';
import { createRoom, joinRoom, leaveRoom, getRoom } from '../services/room.service';
import { Participant } from '../types/room.types';

export const handleRoomEvents = (io: Server, socket: Socket) => {
    socket.on('create-room', (callback) => {
        const roomId = createRoom(socket.id);
        callback({ roomId });
    });

    socket.on('join-room', ({ roomId, name, peerId }: { roomId: string, name: string, peerId?: string }, callback) => {
        const room = getRoom(roomId);
        if (room) {
            const participant: Participant = {
                socketId: socket.id,
                peerId: peerId,
                name: name || 'Guest',
                isAudioOn: true,
                isVideoOn: true
            };

            joinRoom(roomId, participant);
            socket.join(roomId);

            // Notify existing participants
            socket.to(roomId).emit('user-joined', { participant });

            // Return existing participants to the joined user
            callback({
                success: true,
                participants: room.participants.filter(p => p.socketId !== socket.id)
            });
        } else {
            callback({ success: false, error: 'Room not found' });
        }
    });

    socket.on('leave-room', ({ roomId }) => {
        const leftParticipant = leaveRoom(roomId, socket.id);
        if (leftParticipant) {
            socket.leave(roomId);
            io.to(roomId).emit('user-left', { socketId: socket.id });
        }
    });

    socket.on('disconnecting', () => {
        // Handle unexpected disconnects
        const rooms = Array.from(socket.rooms);
        rooms.forEach((roomId) => {
            if (roomId !== socket.id) { // socket.rooms contains the socket.id itself
                const leftParticipant = leaveRoom(roomId, socket.id);
                if (leftParticipant) {
                    io.to(roomId).emit('user-left', { socketId: socket.id });
                }
            }
        });
    });

    // WebRTC Signaling events
    socket.on('signal', (payload) => {
        io.to(payload.target).emit('receiving-signal', {
            signal: payload.signal,
            callerId: socket.id
        });
    });
};
