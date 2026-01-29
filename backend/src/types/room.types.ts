export interface Participant {
    socketId: string;
    peerId?: string; // made optional for initial join
    name: string;
    isAudioOn: boolean;
    isVideoOn: boolean;
}

export interface Room {
    id: string;
    hostId: string;
    participants: Participant[];
    createdAt: Date;
}
