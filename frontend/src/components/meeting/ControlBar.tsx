import React, { useState } from 'react';
import { Mic, MicOff, Video, VideoOff, PhoneOff, MessageSquare, Users } from 'lucide-react';
import { Button } from '../ui/button';
import { useMeetingStore } from '../../store/meetingStore';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '../ui/dialog';

interface ControlBarProps {
    isAudioOn: boolean;
    isVideoOn: boolean;
    toggleAudio: () => void;
    toggleVideo: () => void;
    onLeave: () => void;
    isScreenSharing: boolean;
    onToggleScreenShare: () => void;
}

export const ControlBar = ({
    isAudioOn,
    isVideoOn,
    toggleAudio,
    toggleVideo,
    onLeave,
    isScreenSharing,
    onToggleScreenShare
}: ControlBarProps) => {
    const { toggleChat, toggleParticipants, isChatOpen, isParticipantsOpen } = useMeetingStore();
    const [isLeaveDialogOpen, setIsLeaveDialogOpen] = useState(false);

    return (
        <>
            <div className="flex items-center gap-4">
                <Button
                    variant={isAudioOn ? "secondary" : "destructive"}
                    size="icon"
                    className="h-12 w-12 rounded-full"
                    onClick={toggleAudio}
                    title={isAudioOn ? "Mute Microphone (M)" : "Unmute Microphone (M)"}
                >
                    {isAudioOn ? <Mic className="h-6 w-6" /> : <MicOff className="h-6 w-6" />}
                </Button>

                <Button
                    variant={isVideoOn ? "secondary" : "destructive"}
                    size="icon"
                    className="h-12 w-12 rounded-full"
                    onClick={toggleVideo}
                    title={isVideoOn ? "Stop Video (V)" : "Start Video (V)"}
                >
                    {isVideoOn ? <Video className="h-6 w-6" /> : <VideoOff className="h-6 w-6" />}
                </Button>

                <Button
                    variant={isScreenSharing ? "default" : "secondary"}
                    size="icon"
                    className={cn("h-12 w-12 rounded-full", isScreenSharing && "bg-green-600 hover:bg-green-700")}
                    onClick={onToggleScreenShare}
                    title={isScreenSharing ? "Stop Sharing" : "Share Screen"}
                >
                    <div className="relative">
                        <Share2 className="h-6 w-6" />
                        {isScreenSharing && (
                            <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-gray-900" />
                        )}
                    </div>
                </Button>

                <Button
                    variant={isChatOpen ? "default" : "ghost"}
                    size="icon"
                    className="h-12 w-12 rounded-full text-gray-400 hover:text-white hover:bg-gray-800"
                    onClick={toggleChat}
                    title="Toggle Chat (C)"
                >
                    <MessageSquare className="h-6 w-6" />
                </Button>

                <Button
                    variant={isParticipantsOpen ? "default" : "ghost"}
                    size="icon"
                    className="h-12 w-12 rounded-full text-gray-400 hover:text-white hover:bg-gray-800"
                    onClick={toggleParticipants}
                    title="Toggle Participants"
                >
                    <Users className="h-6 w-6" />
                </Button>

                <Button
                    variant="destructive"
                    size="lg"
                    className="h-12 px-8 rounded-full ml-4"
                    onClick={() => setIsLeaveDialogOpen(true)}
                    title="Leave Meeting (L)"
                >
                    <PhoneOff className="h-6 w-6 mr-2" />
                    Leave
                </Button>
            </div>

            <Dialog open={isLeaveDialogOpen} onOpenChange={setIsLeaveDialogOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Leave Meeting?</DialogTitle>
                        <DialogDescription>
                            Are you sure you want to leave this meeting? You can rejoin later using the same meeting ID.
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setIsLeaveDialogOpen(false)}>Cancel</Button>
                        <Button variant="destructive" onClick={onLeave}>Leave Meeting</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    );
};
