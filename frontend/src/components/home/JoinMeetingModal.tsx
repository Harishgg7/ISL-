

export const JoinMeetingModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
            <div className="bg-white p-6 rounded-lg">
                <h2 className="text-xl font-bold mb-4">Join Meeting</h2>
                <input className="border p-2 w-full mb-4" placeholder="Meeting ID" />
                <button
                    onClick={onClose}
                    className="bg-green-600 text-white px-4 py-2 rounded">
                    Join
                </button>
            </div>
        </div>
    );
};
