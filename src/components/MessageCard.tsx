import { Message } from '../App';
import { Card } from './ui/card';
import { Clock } from 'lucide-react';

interface MessageCardProps {
  message: Message;
}

const formatTimestamp = (timestamp: number): string => {
  const now = Date.now();
  const diff = now - timestamp;
  
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);
  
  if (minutes < 1) return 'Just now';
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 7) return `${days}d ago`;
  
  return new Date(timestamp).toLocaleDateString();
};

export function MessageCard({ message }: MessageCardProps) {
  return (
    <Card className="p-5 bg-white/70 backdrop-blur-sm border-purple-100 shadow-md hover:shadow-lg transition-shadow">
      <div className="flex gap-4">
        {/* Emoji */}
        {message.emoji && (
          <div className="flex-shrink-0">
            <div className="w-12 h-12 rounded-full bg-purple-50 flex items-center justify-center">
              <span className="text-2xl">{message.emoji}</span>
            </div>
          </div>
        )}
        
        {/* Content */}
        <div className="flex-1 min-w-0">
          <p className="text-purple-900 whitespace-pre-wrap break-words">
            {message.content}
          </p>
          
          {/* Timestamp */}
          <div className="flex items-center gap-1 mt-3 text-purple-400">
            <Clock className="w-3 h-3" />
            <span>{formatTimestamp(message.timestamp)}</span>
          </div>
        </div>
      </div>
    </Card>
  );
}
