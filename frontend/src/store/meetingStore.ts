import { create } from 'zustand';
import { Message } from '../types/message.types';

// Temporary type definition if not fully shared yet
interface ParticipantType {
    id: string;
    name: string;
    // Add other fields as needed
}

interface MeetingState {
    roomId: string | null;
    participants: ParticipantType[];
    messages: Message[];
    isChatOpen: boolean;
    isParticipantsOpen: boolean;

    setRoomId: (id: string | null) => void;
    setParticipants: (participants: ParticipantType[]) => void;
    addParticipant: (participant: ParticipantType) => void;
    removeParticipant: (participantId: string) => void;
    addMessage: (message: Message) => void;
    toggleChat: () => void;
    toggleParticipants: () => void;
}

export const useMeetingStore = create<MeetingState>((set) => ({
    roomId: null,
    participants: [],
    messages: [],
    isChatOpen: false,
    isParticipantsOpen: false,

    setRoomId: (id) => set({ roomId: id }),
    setParticipants: (participants) => set({ participants }),
    addParticipant: (participant) => set((state) => ({
        participants: [...state.participants, participant]
    })),
    removeParticipant: (participantId) => set((state) => ({
        participants: state.participants.filter(p => p.id !== participantId)
    })),
    addMessage: (message) => set((state) => ({
        messages: [...state.messages, message]
    })),
    toggleChat: () => set((state) => ({
        isChatOpen: !state.isChatOpen,
        isParticipantsOpen: false // Close participants if chat opens (optional UX choice)
    })),
    toggleParticipants: () => set((state) => ({
        isParticipantsOpen: !state.isParticipantsOpen,
        isChatOpen: false // Close chat if participants opens (optional UX choice)
    })),
}));
