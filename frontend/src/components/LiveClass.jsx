import React, { useState } from 'react';
import { ArrowLeft, Mic, MicOff, Video, VideoOff, Hand, MessageCircle, Users, Signal, WifiOff } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';

const mockMessages = [
  { id: 1, user: 'Teacher', message: 'Welcome everyone to today\'s math class', time: '10:00', isTeacher: true },
  { id: 2, user: 'Rahul', message: 'Good morning sir', time: '10:01', isTeacher: false },
  { id: 3, user: 'Priya', message: 'Sir, can you please repeat the formula?', time: '10:03', isTeacher: false },
  { id: 4, user: 'Teacher', message: 'Of course! The formula is a² + b² = c²', time: '10:04', isTeacher: true },
];

const mockAttendees = [
  { id: 1, name: 'Teacher', status: 'online', handRaised: false },
  { id: 2, name: 'Rahul', status: 'online', handRaised: false },
  { id: 3, name: 'Priya', status: 'online', handRaised: true },
  { id: 4, name: 'Amit', status: 'online', handRaised: false },
  { id: 5, name: 'Sita', status: 'online', handRaised: false },
];

export function LiveClass({ onBack, userType }) {
  const [isMuted, setIsMuted] = useState(true);
  const [isVideoOff, setIsVideoOff] = useState(true);
  const [handRaised, setHandRaised] = useState(false);
  const [chatMessage, setChatMessage] = useState('');
  const [messages, setMessages] = useState(mockMessages);
  const [connectionStatus, setConnectionStatus] = useState('good');

  const isTeacher = userType === 'teacher';

  const sendMessage = () => {
    if (chatMessage.trim()) {
      const newMessage = {
        id: messages.length + 1,
        user: isTeacher ? 'Teacher' : 'You',
        message: chatMessage,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isTeacher
      };
      setMessages([...messages, newMessage]);
      setChatMessage('');
    }
  };

  const getConnectionIcon = () => {
    switch (connectionStatus) {
      case 'good': return <Signal className="w-4 h-4 text-green-600" />;
      case 'poor': return <Signal className="w-4 h-4 text-orange-600" />;
      case 'offline': return <WifiOff className="w-4 h-4 text-red-600" />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-blue-100 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button 
              variant="ghost" 
              size="sm"
              onClick={onBack}
              className="text-blue-600"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-blue-900 text-lg">Mathematics - MATH101</h1>
              <div className="flex items-center gap-2">
                {getConnectionIcon()}
                <span className="text-sm text-slate-600 capitalize">{connectionStatus} connection</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge className="bg-red-100 text-red-800">LIVE</Badge>
            <Badge variant="outline" className="text-slate-600">
              <Users className="w-3 h-3 mr-1" />
              {mockAttendees.length}
            </Badge>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto p-4 grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Video Area */}
        <div className="lg:col-span-2 space-y-4">
          {/* Main Video */}
          <Card className="bg-black aspect-video flex items-center justify-center relative overflow-hidden">
            {connectionStatus === 'offline' ? (
              <div className="text-center text-white">
                <WifiOff className="w-12 h-12 mx-auto mb-2 opacity-50" />
                <p>Connection lost. Trying to reconnect...</p>
              </div>
            ) : (
              <>
                <div className="text-center text-white">
                  <Video className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <p className="opacity-75">Teacher's Video</p>
                  {connectionStatus === 'poor' && (
                    <p className="text-orange-300 text-sm mt-2">Low quality mode (bandwidth optimized)</p>
                  )}
                </div>
                <div className="absolute bottom-4 left-4 bg-black bg-opacity-50 text-white px-2 py-1 rounded text-sm">
                  Teacher
                </div>
              </>
            )}
          </Card>

          {/* Controls */}
          <div className="flex justify-center gap-4">
            <Button
              variant={isMuted ? "default" : "outline"}
              size="lg"
              onClick={() => setIsMuted(!isMuted)}
              className={`w-14 h-14 rounded-full ${isMuted ? 'bg-red-600 hover:bg-red-700' : 'border-slate-300'}`}
            >
              {isMuted ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
            </Button>

            <Button
              variant={isVideoOff ? "default" : "outline"}
              size="lg"
              onClick={() => setIsVideoOff(!isVideoOff)}
              className={`w-14 h-14 rounded-full ${isVideoOff ? 'bg-red-600 hover:bg-red-700' : 'border-slate-300'}`}
            >
              {isVideoOff ? <VideoOff className="w-6 h-6" /> : <Video className="w-6 h-6" />}
            </Button>

            {!isTeacher && (
              <Button
                variant={handRaised ? "default" : "outline"}
                size="lg"
                onClick={() => setHandRaised(!handRaised)}
                className={`w-14 h-14 rounded-full ${handRaised ? 'bg-orange-600 hover:bg-orange-700' : 'border-slate-300'}`}
              >
                <Hand className="w-6 h-6" />
              </Button>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Attendees */}
          <Card className="p-4">
            <h3 className="font-medium text-slate-900 mb-3 flex items-center gap-2">
              <Users className="w-4 h-4" />
              Attendees ({mockAttendees.length})
            </h3>
            <ScrollArea className="h-40">
              <div className="space-y-2">
                {mockAttendees.map((attendee) => (
                  <div key={attendee.id} className="flex items-center justify-between p-2 bg-slate-50 rounded">
                    <span className="text-sm">{attendee.name}</span>
                    <div className="flex items-center gap-1">
                      {attendee.handRaised && <Hand className="w-3 h-3 text-orange-600" />}
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </Card>

          {/* Chat */}
          <Card className="p-4 flex-1">
            <h3 className="font-medium text-slate-900 mb-3 flex items-center gap-2">
              <MessageCircle className="w-4 h-4" />
              Chat
            </h3>
            
            <ScrollArea className="h-60 mb-4">
              <div className="space-y-3">
                {messages.map((msg) => (
                  <div key={msg.id} className={`p-2 rounded-lg ${msg.isTeacher ? 'bg-blue-50' : 'bg-slate-50'}`}>
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`text-xs font-medium ${msg.isTeacher ? 'text-blue-700' : 'text-slate-700'}`}>
                        {msg.user}
                      </span>
                      <span className="text-xs text-slate-500">{msg.time}</span>
                    </div>
                    <p className="text-sm text-slate-800">{msg.message}</p>
                  </div>
                ))}
              </div>
            </ScrollArea>

            <div className="flex gap-2">
              <Input
                value={chatMessage}
                onChange={(e) => setChatMessage(e.target.value)}
                placeholder="Type a message..."
                onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                className="flex-1 text-sm"
              />
              <Button onClick={sendMessage} size="sm" className="bg-blue-600 hover:bg-blue-700">
                Send
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}