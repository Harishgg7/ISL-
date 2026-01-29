import { generateRoomId } from '../utils/roomId.generator';
import { Room, Participant } from '../types/room.types';

const rooms = new Map<string, Room>();

export const createRoom = (hostId: string): string => {
    const roomId = generateRoomId();
    rooms.set(roomId, {
        id: roomId,
        hostId,
        participants: [],
        createdAt: new Date()
    });
    return roomId;
};

export const getRoom = (roomId: string): Room | undefined => {
    return rooms.get(roomId);
};

export const joinRoom = (roomId: string, participant: Participant): boolean => {
    const room = rooms.get(roomId);
    if (room) {
        // Check if already in room to prevent duplicates if useful
        const exists = room.participants.find(p => p.socketId === participant.socketId);
        if (!exists) {
            room.participants.push(participant);
        }
        return true;
    }
    return false;
};

export const leaveRoom = (roomId: string, socketId: string): Participant | null => {
    const room = rooms.get(roomId);
    if (room) {
        const index = room.participants.findIndex(p => p.socketId === socketId);
        if (index !== -1) {
            const [leftParticipant] = room.participants.splice(index, 1);
            // If room empty, delete room
            if (room.participants.length === 0) {
                rooms.delete(roomId);
            }
            return leftParticipant;
        }
    }
    return null;
};
