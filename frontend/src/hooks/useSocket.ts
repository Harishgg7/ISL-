import { useEffect, useRef } from 'react';
import { io, Socket } from 'socket.io-client';
import { BACKEND_URL } from '../utils/constants';

// Singleton socket instance
let socketInstance: Socket | null = null;

const getSocket = () => {
    if (!socketInstance) {
        socketInstance = io(BACKEND_URL);
    }
    return socketInstance;
};

export const useSocket = () => {
    const socket = useRef<Socket>(getSocket());

    useEffect(() => {
        return () => {
            // Optional: Don't disconnect on unmount if we want to keep connection across pages
            // But for now, we might want to keep it appropriately managed
        };
    }, []);

    return socket.current;
};
