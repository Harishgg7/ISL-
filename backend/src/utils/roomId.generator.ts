export const generateRoomId = (): string => {
    // Generate a 10-digit random number string
    return Math.floor(1000000000 + Math.random() * 9000000000).toString();
};
