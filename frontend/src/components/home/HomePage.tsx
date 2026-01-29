import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../ui/dialog';
import { createRoom, joinRoom } from '../../services/socket.service';
import { Video, Users, Mic, Share2 } from 'lucide-react';
import { useUserStore } from '../../store/userStore';
import { useToast } from '../ui/use-toast';

export const HomePage = () => {
    const navigate = useNavigate();
    const [roomId, setRoomId] = useState('');
    const [isJoinDialogOpen, setIsJoinDialogOpen] = useState(false);
    const [name, setName] = useState('');
    const [isCreating, setIsCreating] = useState(false);
    const { setUserId } = useUserStore();
    const { addToast } = useToast();

    const handleCreateRoom = () => {
        setIsCreating(true);
        createRoom((newRoomId) => {
            setIsCreating(false);
            if (newRoomId) {
                navigate(`/room/${newRoomId}`);
                addToast('Meeting created successfully!', 'success');
            } else {
                addToast('Failed to create meeting. Please check backend.', 'error');
            }
        });
    };

    const handleJoinClick = () => {
        if (roomId.length >= 10) {
            setIsJoinDialogOpen(true);
        } else {
            addToast('Please enter a valid, 10-digit meeting ID.', 'error');
        }
    };

    const handleJoinConfirm = () => {
        if (!name.trim()) return;

        joinRoom(roomId, name, (response) => {
            if (response && response.success) {
                setUserId(name);
                navigate(`/room/${roomId}`);
                addToast(`Joined room as ${name}`, 'success');
            } else {
                addToast('Failed to join room: ' + (response?.error || 'Unknown error'), 'error');
            }
        });
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
            {/* Header */}
            <header className="border-b bg-white dark:bg-gray-950 px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <div className="p-2 bg-blue-600 rounded-lg">
                        <Video className="text-white h-6 w-6" />
                    </div>
                    <span className="text-xl font-bold text-gray-900 dark:text-white">MeetNow</span>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-1 container mx-auto px-4 py-16 flex flex-col lg:flex-row items-center justify-center gap-12">
                {/* Left Side - Hero */}
                <div className="flex-1 max-w-xl space-y-8">
                    <div className="space-y-4">
                        <h1 className="text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white leading-tight">
                            Premium video meetings for everyone.
                        </h1>
                        <p className="text-xl text-gray-600 dark:text-gray-400">
                            Connect, collaborate, and celebrate from anywhere with secure, high-quality video calling.
                        </p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4">
                        <Button
                            size="lg"
                            className="text-lg px-8 h-14 bg-blue-600 hover:bg-blue-700"
                            onClick={handleCreateRoom}
                            disabled={isCreating}
                        >
                            <Video className="mr-2 h-5 w-5" />
                            {isCreating ? 'Creating...' : 'New Meeting'}
                        </Button>

                        <div className="flex items-center gap-2">
                            <div className="relative">
                                <Users className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                                <Input
                                    className="h-14 pl-10 text-lg w-64"
                                    placeholder="Enter connection code"
                                    value={roomId}
                                    onChange={(e) => setRoomId(e.target.value)}
                                />
                            </div>
                            <Button
                                variant="secondary"
                                size="lg"
                                className="h-14 text-lg font-semibold"
                                onClick={handleJoinClick}
                                disabled={roomId.length < 5}
                            >
                                Join
                            </Button>
                        </div>
                    </div>
                    <div className="border-t pt-8 mt-8">
                        <p className="text-sm font-medium text-gray-500 mb-4">TRUSTED FEATURES</p>
                        <div className="grid grid-cols-3 gap-4">
                            <div className="flex items-center gap-2 text-gray-600">
                                <Share2 className="h-5 w-5 text-blue-500" />
                                <span>Screen Sharing</span>
                            </div>
                            <div className="flex items-center gap-2 text-gray-600">
                                <Mic className="h-5 w-5 text-blue-500" />
                                <span>Crystal Audio</span>
                            </div>
                            <div className="flex items-center gap-2 text-gray-600">
                                <Users className="h-5 w-5 text-blue-500" />
                                <span>Group Calls</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Side - Visual */}
                <div className="flex-1 w-full max-w-lg">
                    <Card className="w-full shadow-2xl border-0 overflow-hidden bg-gray-900 text-white">
                        <CardHeader className="border-b border-gray-800 bg-gray-950 p-4">
                            <div className="flex items-center gap-2">
                                <div className="flex gap-1.5">
                                    <div className="w-3 h-3 rounded-full bg-red-500" />
                                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                                    <div className="w-3 h-3 rounded-full bg-green-500" />
                                </div>
                                <div className="ml-4 text-xs text-gray-400 bg-gray-800 px-3 py-1 rounded-full flex-1 text-center">
                                    meet.google.com/abc-defg-hij
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="p-0 aspect-video relative bg-gray-800">
                            <div className="absolute inset-0 grid grid-cols-2 grid-rows-2 gap-1 p-1">
                                <div className="bg-gray-700 rounded flex items-center justify-center">
                                    <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center text-xl font-bold">JD</div>
                                </div>
                                <div className="bg-gray-700 rounded flex items-center justify-center">
                                    <div className="w-12 h-12 rounded-full bg-green-500 flex items-center justify-center text-xl font-bold">AS</div>
                                </div>
                                <div className="bg-gray-700 rounded flex items-center justify-center">
                                    <div className="w-12 h-12 rounded-full bg-purple-500 flex items-center justify-center text-xl font-bold">MK</div>
                                </div>
                                <div className="bg-gray-700 rounded flex items-center justify-center relative overflow-hidden">
                                    <div className="w-full h-full bg-gray-600 animate-pulse" />
                                    <div className="absolute bottom-2 right-2 bg-black/50 px-2 py-1 rounded text-xs">You</div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </main>

            {/* Join Dialog */}
            <Dialog open={isJoinDialogOpen} onOpenChange={setIsJoinDialogOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Join Meeting</DialogTitle>
                        <DialogDescription>
                            Enter your name to join the meeting.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                        <div className="space-y-2">
                            <Input
                                placeholder="Your Name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                autoFocus
                            />
                        </div>
                    </div>
                    <div className="flex justify-end gap-2">
                        <Button variant="outline" onClick={() => setIsJoinDialogOpen(false)}>Cancel</Button>
                        <Button onClick={handleJoinConfirm} disabled={!name.trim()}>Join Now</Button>
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    );
};
