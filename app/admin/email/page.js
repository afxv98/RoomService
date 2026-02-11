'use client';

import { useState } from 'react';
import { Mail, Send, Paperclip } from 'lucide-react';
import Button from '@/components/shared/Button';

export default function EmailHubPage() {
  const [selectedThread, setSelectedThread] = useState(1);

  const emailThreads = [
    { id: 1, from: 'John Smith - The Dorchester', subject: 'Integration Questions', date: '2026-01-23', unread: true },
    { id: 2, from: 'Emma Thompson - Claridge\'s', subject: 'Re: Pricing Discussion', date: '2026-01-22', unread: false },
    { id: 3, from: 'Michael Roberts - The Savoy', subject: 'Demo Follow-up', date: '2026-01-21', unread: false },
    { id: 4, from: 'Marie Dubois - The Ritz Paris', subject: 'Technical Requirements', date: '2026-01-20', unread: true },
  ];

  const currentThread = emailThreads.find(t => t.id === selectedThread);

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-charcoal font-playfair mb-2">Email Hub</h1>
        <p className="text-gray-600">Manage customer communications</p>
      </div>

      <div className="bg-white rounded-sm shadow-md border border-gray-200 overflow-hidden">
        <div className="grid md:grid-cols-3" style={{ height: 'calc(100vh - 220px)', minHeight: '500px', maxHeight: '800px' }}>
          {/* Email List */}
          <div className="col-span-1 border-r border-gray-200 overflow-y-auto">
            <div className="p-4 border-b border-gray-200">
              <h2 className="font-bold">Inbox</h2>
            </div>
            <div>
              {emailThreads.map((thread) => (
                <div
                  key={thread.id}
                  onClick={() => setSelectedThread(thread.id)}
                  className={`p-4 border-b border-gray-200 cursor-pointer hover:bg-gray-50 transition-colors ${
                    selectedThread === thread.id ? 'bg-blue-50 border-l-4 border-l-copper' : ''
                  }`}
                >
                  <div className="flex items-start justify-between mb-1">
                    <h3 className={`text-sm font-bold ${thread.unread ? 'text-charcoal' : 'text-gray-600'}`}>
                      {thread.from}
                    </h3>
                    {thread.unread && (
                      <span className="w-2 h-2 bg-copper rounded-full"></span>
                    )}
                  </div>
                  <p className="text-sm text-gray-600 mb-1">{thread.subject}</p>
                  <p className="text-xs text-gray-400">{thread.date}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Email Content */}
          <div className="col-span-2 flex flex-col">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-bold mb-2">{currentThread?.subject}</h2>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Mail className="w-4 h-4" />
                <span>{currentThread?.from}</span>
                <span>•</span>
                <span>{currentThread?.date}</span>
              </div>
            </div>

            <div className="flex-1 p-6 overflow-y-auto" style={{ maxHeight: 'calc(100vh - 500px)', minHeight: '200px' }}>
              <div className="bg-gray-50 p-4 rounded-sm mb-4">
                <p className="text-gray-700">
                  Hi Team,
                  <br /><br />
                  I wanted to follow up on our conversation regarding the RoomService AI integration with our Simphony system.
                  <br /><br />
                  Could you provide more details about the implementation timeline and what resources we'll need from our IT team?
                  <br /><br />
                  Thanks,<br />
                  {currentThread?.from.split(' - ')[0]}
                </p>
              </div>

              <div className="bg-blue-50 p-4 rounded-sm border-l-4 border-copper">
                <p className="text-xs text-gray-500 mb-2">Your Reply (Draft)</p>
                <p className="text-gray-700">
                  Hi {currentThread?.from.split(' - ')[0]},
                  <br /><br />
                  Thank you for reaching out...
                </p>
              </div>
            </div>

            <div className="p-6 border-t border-gray-200">
              <div className="mb-4">
                <textarea
                  className="w-full h-32 p-4 border border-gray-300 rounded-sm focus:outline-none focus:border-copper"
                  placeholder="Type your reply..."
                />
              </div>
              <div className="flex items-center gap-2">
                <Button onClick={() => console.log('Send email')}>
                  <Send className="w-4 h-4 mr-2" /> Send Reply
                </Button>
                <Button variant="secondary">
                  <Paperclip className="w-4 h-4 mr-2" /> Attach File
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
