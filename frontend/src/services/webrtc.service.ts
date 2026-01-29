export class WebRTCService {
    peerConnection: RTCPeerConnection;

    constructor(config: RTCConfiguration) {
        this.peerConnection = new RTCPeerConnection(config);
    }

    async createOffer(): Promise<RTCSessionDescriptionInit> {
        const offer = await this.peerConnection.createOffer();
        await this.peerConnection.setLocalDescription(offer);
        return offer;
    }

    async createAnswer(offer: RTCSessionDescriptionInit): Promise<RTCSessionDescriptionInit> {
        await this.peerConnection.setRemoteDescription(offer);
        const answer = await this.peerConnection.createAnswer();
        await this.peerConnection.setLocalDescription(answer);
        return answer;
    }

    async handleAnswer(answer: RTCSessionDescriptionInit): Promise<void> {
        await this.peerConnection.setRemoteDescription(answer);
    }

    async handleCandidate(candidate: RTCIceCandidateInit): Promise<void> {
        await this.peerConnection.addIceCandidate(candidate);
    }
}
