import { useState } from 'react';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Card } from './ui/card';
import { Send, AlertCircle, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner@2.0.3';

interface MessageFormProps {
  onSubmit: (content: string, emoji?: string) => void;
}

const EMOJI_OPTIONS = ['💙', '💜', '🌸', '🌟', '🌈', '🕊️', '🌙', '☁️'];

// Basic content moderation
const containsHarmfulContent = (text: string): boolean => {
  const harmfulPatterns = [
    /\b(kill|murder|suicide|harm)\s+(myself|yourself|themselves)\b/i,
    /\b(specific violent threats)\b/i,
    // Add more patterns as needed
  ];
  
  return harmfulPatterns.some(pattern => pattern.test(text));
};

export function MessageForm({ onSubmit }: MessageFormProps) {
  const [content, setContent] = useState('');
  const [selectedEmoji, setSelectedEmoji] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!content.trim()) {
      toast.error('Please write something before sharing');
      return;
    }

    if (content.trim().length < 3) {
      toast.error('Please share a bit more (at least 3 characters)');
      return;
    }

    if (containsHarmfulContent(content)) {
      toast.error('Your message contains content that may be harmful. If you\'re in crisis, please reach out to a crisis helpline.');
      return;
    }

    setIsSubmitting(true);

    // Simulate submission delay for better UX
    setTimeout(() => {
      onSubmit(content.trim(), selectedEmoji || undefined);
      setContent('');
      setSelectedEmoji('');
      setIsSubmitting(false);
      setShowSuccess(true);
      toast.success('Your thoughts have been shared anonymously');
      
      setTimeout(() => setShowSuccess(false), 3000);
    }, 500);
  };

  return (
    <Card className="p-6 bg-white/80 backdrop-blur-sm border-purple-200 shadow-lg">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="vent-message" className="block text-purple-900 mb-2">
            Share your thoughts anonymously
          </label>
          <Textarea
            id="vent-message"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="What's on your mind? This is a safe space to express yourself..."
            className="min-h-[120px] resize-none border-purple-200 focus:border-purple-400 focus:ring-purple-400"
            disabled={isSubmitting}
            maxLength={1000}
          />
          <div className="flex items-center justify-between mt-2 text-purple-500">
            <span className="flex items-center gap-1">
              <AlertCircle className="w-4 h-4" />
              <span>Anonymous & Safe</span>
            </span>
            <span>{content.length}/1000</span>
          </div>
        </div>

        {/* Emoji Selector */}
        <div>
          <label className="block text-purple-900 mb-2">
            Add a feeling (optional)
          </label>
          <div className="flex gap-2 flex-wrap">
            {EMOJI_OPTIONS.map((emoji) => (
              <button
                key={emoji}
                type="button"
                onClick={() => setSelectedEmoji(emoji === selectedEmoji ? '' : emoji)}
                className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                  selectedEmoji === emoji
                    ? 'bg-purple-200 scale-110 shadow-md'
                    : 'bg-purple-50 hover:bg-purple-100 hover:scale-105'
                }`}
                disabled={isSubmitting}
              >
                <span className="text-2xl">{emoji}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex justify-end">
          <Button
            type="submit"
            disabled={isSubmitting || !content.trim()}
            className="bg-purple-500 hover:bg-purple-600 text-white gap-2"
          >
            <AnimatePresence mode="wait">
              {showSuccess ? (
                <motion.div
                  key="success"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                >
                  <CheckCircle className="w-4 h-4" />
                </motion.div>
              ) : (
                <motion.div
                  key="send"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                >
                  <Send className="w-4 h-4" />
                </motion.div>
              )}
            </AnimatePresence>
            {isSubmitting ? 'Sharing...' : showSuccess ? 'Shared!' : 'Share Anonymously'}
          </Button>
        </div>
      </form>
    </Card>
  );
}
