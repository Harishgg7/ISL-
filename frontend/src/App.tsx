
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HomePage } from './components/home/HomePage';
import { MeetingRoom } from './components/meeting/MeetingRoom';
import { ToastProvider } from './components/ui/use-toast';
import './index.css';

function App() {
    return (
        <BrowserRouter>
            <ToastProvider>
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/room/:roomId" element={<MeetingRoom />} />
                </Routes>
            </ToastProvider>
        </BrowserRouter>
    );
}

export default App;
