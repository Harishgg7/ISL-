
import { useMeetingStore } from '../../store/meetingStore';
import { X, Mic, Video } from 'lucide-react';
import { Button } from '../ui/button';
// We'd import types properly in a real setup

export const ParticipantsList = () => {
    const { toggleParticipants, participants } = useMeetingStore();

    // Fake participants for visual if empty (since sync logic is basic in Phase 5)
    // In a real app, `participants` would be synced via socket events `user-joined`
    // For now, let's show at least the "You" or local user if list is empty
    const displayParticipants = participants.length > 0 ? participants : [];

    return (
        <div className="flex flex-col h-full bg-gray-900 border-l border-gray-800">
            <div className="flex items-center justify-between p-4 border-b border-gray-800">
                <h2 className="font-semibold text-white">Participants ({displayParticipants.length})</h2>
                <Button variant="ghost" size="icon" onClick={toggleParticipants} className="h-8 w-8 text-gray-400 hover:text-white">
                    <X className="h-4 w-4" />
                </Button>
            </div>

            <div className="flex-1 overflow-y-auto p-2">
                {displayParticipants.length === 0 && (
                    <div className="p-4 text-center text-gray-500 text-sm">
                        Only you are in this room
                    </div>
                )}
                {displayParticipants.map((p) => (
                    <div key={p.id} className="flex items-center justify-between p-2 hover:bg-gray-800 rounded-lg">
                        <div className="flex items-center gap-3">
                            <div className="h-8 w-8 rounded-full bg-blue-600 flex items-center justify-center text-xs font-bold text-white">
                                {p.name.charAt(0).toUpperCase()}
                            </div>
                            <span className="text-gray-200 text-sm">{p.name}</span>
                        </div>
                        <div className="flex gap-2">
                            {/* Placeholders for status - in real app would read from participant state */}
                            <Mic className="h-4 w-4 text-gray-400" />
                            <Video className="h-4 w-4 text-gray-400" />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
