import { Message } from '../App';
import { MessageCard } from './MessageCard';
import { MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface MessageFeedProps {
  messages: Message[];
}

export function MessageFeed({ messages }: MessageFeedProps) {
  if (messages.length === 0) {
    return (
      <div className="text-center py-16">
        <MessageCircle className="w-16 h-16 text-purple-300 mx-auto mb-4" />
        <h2 className="text-purple-600 mb-2">No messages yet</h2>
        <p className="text-purple-500">
          Be the first to share your thoughts in this safe space
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-purple-900">Community Vents</h2>
        <span className="text-purple-500">
          {messages.length} {messages.length === 1 ? 'message' : 'messages'}
        </span>
      </div>
      
      <div className="space-y-4">
        {messages.map((message, index) => (
          <motion.div
            key={message.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <MessageCard message={message} />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
