import { io, Socket } from 'socket.io-client';
import { BACKEND_URL } from '../utils/constants';

let socket: Socket | null = null;

export const getSocket = (): Socket => {
    if (!socket) {
        socket = io(BACKEND_URL);
    }
    return socket;
};

export const disconnectSocket = () => {
    if (socket) {
        socket.disconnect();
        socket = null;
    }
};

export const createRoom = (callback: (roomId: string) => void) => {
    if (!socket) getSocket();
    socket?.emit('create-room', ({ roomId }: { roomId: string }) => {
        callback(roomId);
    });
};

export const joinRoom = (roomId: string, name: string, callback: (response: any) => void) => {
    if (!socket) getSocket();
    socket?.emit('join-room', { roomId, name }, callback);
};
