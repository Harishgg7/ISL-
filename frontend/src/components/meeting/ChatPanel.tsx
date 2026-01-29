import React, { useState, useEffect, useRef } from 'react';
import { useMeetingStore } from '../../store/meetingStore';
import { useChat } from '../../hooks/useChat';
import { useUserStore } from '../../store/userStore';
import { X, Send } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Message } from '../../types/message.types';

export const ChatPanel = () => {
    const { toggleChat, messages, roomId } = useMeetingStore();
    const { userId } = useUserStore();
    const { sendMessage } = useChat(roomId || '', userId || 'Guest');
    const [inputValue, setInputValue] = useState('');
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    const handleSend = (e: React.FormEvent) => {
        e.preventDefault();
        if (inputValue.trim()) {
            sendMessage(inputValue);
            setInputValue('');
        }
    };

    return (
        <div className="flex flex-col h-full bg-gray-900 border-l border-gray-800">
            <div className="flex items-center justify-between p-4 border-b border-gray-800">
                <h2 className="font-semibold text-white">Messages</h2>
                <Button variant="ghost" size="icon" onClick={toggleChat} className="h-8 w-8 text-gray-400 hover:text-white">
                    <X className="h-4 w-4" />
                </Button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4" ref={scrollRef}>
                {messages.map((msg: Message) => {
                    const isMe = msg.senderName === userId;
                    return (
                        <div key={msg.id} className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
                            <div className="text-xs text-gray-400 mb-1">{msg.senderName}</div>
                            <div className={`px-3 py-2 rounded-lg max-w-[85%] break-words ${isMe ? 'bg-blue-600 text-white' : 'bg-gray-800 text-gray-200'
                                }`}>
                                {msg.content}
                            </div>
                            <div className="text-[10px] text-gray-500 mt-1">
                                {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </div>
                        </div>
                    );
                })}
            </div>

            <form onSubmit={handleSend} className="p-4 border-t border-gray-800 flex gap-2">
                <Input
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Type a message..."
                    className="bg-gray-800 border-0 text-white focus-visible:ring-blue-600"
                />
                <Button type="submit" size="icon" disabled={!inputValue.trim()} className="bg-blue-600 hover:bg-blue-700">
                    <Send className="h-4 w-4" />
                </Button>
            </form>
        </div>
    );
};
