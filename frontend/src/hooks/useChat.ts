import { useEffect } from 'react';
import { useSocket } from './useSocket';
import { useMeetingStore } from '../store/meetingStore';
import { Message } from '../types/message.types';

export const useChat = (roomId: string, userName: string) => {
    const socket = useSocket();
    const { addMessage } = useMeetingStore();

    useEffect(() => {
        if (!socket) return;

        socket.on('receive-message', (message: Message) => {
            addMessage(message);
        });

        return () => {
            socket.off('receive-message');
        };
    }, [socket, addMessage]);

    const sendMessage = (content: string) => {
        if (socket && content.trim()) {
            socket.emit('send-message', { roomId, message: content, senderName: userName });
        }
    };

    return { sendMessage };
};
