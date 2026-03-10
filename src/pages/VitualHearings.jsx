import React, { useState } from 'react';
import { FaVideo, FaMicrophone, FaMicrophoneSlash, FaVideoSlash, FaPhone, FaUserFriends, FaShareSquare, FaEllipsisH, FaComments, FaRegHandPaper, FaRegCalendarAlt,FaCog, FaInfoCircle,FaChevronDown, FaChevronUp,FaRegClock} from 'react-icons/fa';

const VirtualHearings = () => {
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [showParticipants, setShowParticipants] = useState(false);
  const [activeTab, setActiveTab] = useState('hearing');
  const [chatMessages, setChatMessages] = useState([
    { id: 1, sender: 'Court Clerk', message: 'The hearing will begin in 5 minutes', time: '10:55 AM' },
    { id: 2, sender: 'Judge Williams', message: 'Please ensure all documents are ready', time: '10:56 AM' },
    { id: 3, sender: 'Attorney Smith', message: 'Submitted the additional evidence', time: '10:58 AM' }
  ]);
  const [newMessage, setNewMessage] = useState('');

  const participants = [
    { id: 1, name: 'Judge Williams', role: 'Presiding Judge', isSpeaking: true },
    { id: 2, name: 'Attorney Smith', role: 'Plaintiff Counsel', isSpeaking: false },
    { id: 3, name: 'Attorney Johnson', role: 'Defense Counsel', isSpeaking: false },
    { id: 4, name: 'John Doe', role: 'Plaintiff', isSpeaking: false },
    { id: 5, name: 'Jane Smith', role: 'Defendant', isSpeaking: false },
    { id: 6, name: 'Court Clerk', role: 'Court Clerk', isSpeaking: false }
  ];

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (newMessage.trim()) {
      setChatMessages([
        ...chatMessages,
        {
          id: chatMessages.length + 1,
          sender: 'You',
          message: newMessage,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
      setNewMessage('');
    }
  };

  const toggleMute = () => setIsMuted(!isMuted);
  const toggleVideo = () => setIsVideoOff(!isVideoOff);
  const toggleParticipants = () => setShowParticipants(!showParticipants);

  return (
    <div className="flex flex-col h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-blue-800 text-white p-4 shadow-md">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <FaVideo className="text-xl" />
            <h1 className="text-xl font-bold">Virtual Court Hearing</h1>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <FaRegClock className="text-gray-300" />
              <span>10:30 AM - 12:00 PM</span>
            </div>
            <div className="flex items-center space-x-1">
              <FaRegCalendarAlt className="text-gray-300" />
              <span>June 15, 2023</span>
            </div>
            <div className="flex items-center space-x-1">
              <FaInfoCircle className="text-gray-300" />
              <span>Case #CV-2023-04567</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <div className="w-64 bg-white border-r border-gray-200 flex flex-col">
          <div className="p-4 border-b border-gray-200">
            <h2 className="font-semibold text-lg flex items-center">
              <FaUserFriends className="mr-2" />
              Participants ({participants.length})
            </h2>
          </div>
          <div className="flex-1 overflow-y-auto">
            {participants.map((participant) => (
              <div
                key={participant.id}
                className={`p-3 border-b border-gray-100 flex items-center ${participant.isSpeaking ? 'bg-blue-50' : ''}`}
              >
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-semibold">
                    {participant.name.charAt(0)}
                  </div>
                  {participant.isSpeaking && (
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-green-500 border-2 border-white"></div>
                  )}
                </div>
                <div className="ml-3">
                  <div className="font-medium">{participant.name}</div>
                  <div className="text-xs text-gray-500">{participant.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Main Hearing Area */}
        <div className="flex-1 flex flex-col">
          {/* Video Grid */}
          <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4 overflow-y-auto">
            {/* Judge's Video (larger) */}
            <div className="bg-gray-200 rounded-lg overflow-hidden col-span-1 md:col-span-2 lg:col-span-3 flex flex-col">
              <div className="flex-1 bg-black flex items-center justify-center relative">
                {isVideoOff ? (
                  <div className="w-full h-full bg-gray-800 flex items-center justify-center">
                    <div className="w-32 h-32 rounded-full bg-gray-700 flex items-center justify-center">
                      <span className="text-white text-4xl">JW</span>
                    </div>
                  </div>
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <span className="text-white">Judge's Video Feed</span>
                  </div>
                )}
                <div className="absolute bottom-4 left-4 bg-black bg-opacity-50 text-white px-3 py-1 rounded-full">
                  <span>Judge Williams</span>
                </div>
              </div>
            </div>

            {/* Other Participants */}
            {participants.filter(p => p.role !== 'Presiding Judge').map((participant) => (
              <div key={participant.id} className="bg-gray-200 rounded-lg overflow-hidden flex flex-col">
                <div className="flex-1 bg-black flex items-center justify-center relative">
                  <div className="w-full h-full bg-gray-800 flex items-center justify-center">
                    <div className="w-20 h-20 rounded-full bg-gray-700 flex items-center justify-center">
                      <span className="text-white text-2xl">{participant.name.charAt(0)}</span>
                    </div>
                  </div>
                  <div className="absolute bottom-2 left-2 bg-black bg-opacity-50 text-white px-2 py-1 rounded-full text-xs">
                    <span>{participant.name}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Controls */}
          <div className="bg-white border-t border-gray-200 p-4">
            <div className="flex justify-center space-x-6">
              <button
                onClick={toggleMute}
                className={`flex flex-col items-center justify-center p-2 rounded-full ${isMuted ? 'bg-red-100 text-red-600' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
              >
                {isMuted ? (
                  <FaMicrophoneSlash className="text-xl" />
                ) : (
                  <FaMicrophone className="text-xl" />
                )}
                <span className="text-xs mt-1">{isMuted ? 'Unmute' : 'Mute'}</span>
              </button>
              <button
                onClick={toggleVideo}
                className={`flex flex-col items-center justify-center p-2 rounded-full ${isVideoOff ? 'bg-red-100 text-red-600' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
              >
                {isVideoOff ? (
                  <FaVideoSlash className="text-xl" />
                ) : (
                  <FaVideo className="text-xl" />
                )}
                <span className="text-xs mt-1">{isVideoOff ? 'Start Video' : 'Stop Video'}</span>
              </button>
              <button className="flex flex-col items-center justify-center p-2 rounded-full bg-red-100 text-red-600 hover:bg-red-200">
                <FaPhone className="text-xl transform rotate-135" />
                <span className="text-xs mt-1">Leave</span>
              </button>
              <button className="flex flex-col items-center justify-center p-2 rounded-full bg-gray-100 text-gray-700 hover:bg-gray-200">
                <FaShareSquare className="text-xl" />
                <span className="text-xs mt-1">Share</span>
              </button>
              <button className="flex flex-col items-center justify-center p-2 rounded-full bg-gray-100 text-gray-700 hover:bg-gray-200">
                <FaRegHandPaper className="text-xl" />
                <span className="text-xs mt-1">Raise Hand</span>
              </button>
              <button className="flex flex-col items-center justify-center p-2 rounded-full bg-gray-100 text-gray-700 hover:bg-gray-200">
                <FaEllipsisH className="text-xl" />
                <span className="text-xs mt-1">More</span>
              </button>
            </div>
          </div>
        </div>

        {/* Chat Panel */}
        <div className="w-80 bg-white border-l border-gray-200 flex flex-col">
          <div className="p-4 border-b border-gray-200">
            <div className="flex justify-between items-center">
              <h2 className="font-semibold text-lg flex items-center">
                <FaComments className="mr-2" />
                Hearing Chat
              </h2>
              <button onClick={() => setShowParticipants(!showParticipants)} className="text-gray-500">
                {showParticipants ? <FaChevronDown /> : <FaChevronUp />}
              </button>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {chatMessages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.sender === 'You' ? 'justify-end' : ''}`}>
                <div className={`max-w-xs rounded-lg px-4 py-2 ${msg.sender === 'You' ? 'bg-blue-500 text-white' : 'bg-gray-100'}`}>
                  <div className="font-medium text-sm">{msg.sender}</div>
                  <div className="text-sm">{msg.message}</div>
                  <div className={`text-xs mt-1 ${msg.sender === 'You' ? 'text-blue-100' : 'text-gray-500'}`}>
                    {msg.time}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="p-4 border-t border-gray-200">
            <form onSubmit={handleSendMessage} className="flex">
              <input
                type="text"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Type a message..."
                className="flex-1 border border-gray-300 rounded-l-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button
                type="submit"
                className="bg-blue-600 text-white px-4 py-2 rounded-r-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                Send
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VirtualHearings;