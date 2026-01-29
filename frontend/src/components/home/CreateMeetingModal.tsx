

export const CreateMeetingModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
            <div className="bg-white p-6 rounded-lg">
                <h2 className="text-xl font-bold mb-4">Create Meeting</h2>
                <button
                    onClick={onClose}
                    className="bg-blue-600 text-white px-4 py-2 rounded">
                    Start Meeting
                </button>
            </div>
        </div>
    );
};
