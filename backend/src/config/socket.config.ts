import { Server, Socket } from 'socket.io';
import { handleRoomEvents } from '../controllers/room.controller';

export const configureSocket = (io: Server) => {
    io.on('connection', (socket: Socket) => {
        console.log('User connected:', socket.id);

        handleRoomEvents(io, socket);

        socket.on('disconnect', () => {
            console.log('User disconnected:', socket.id);
        });
    });
};
