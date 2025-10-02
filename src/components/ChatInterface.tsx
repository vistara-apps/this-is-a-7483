import React, { useState, useRef, useEffect } from 'react';
import { Send, Mic, Bot, User, Lightbulb } from 'lucide-react';
import { ChatMessage } from '../types';

interface ChatInterfaceProps {
  variant?: 'withTools' | 'compact' | 'fullscreen';
  onClose?: () => void;
}

const suggestedPrompts = [
  "How much cilantro do we have left?",
  "What dishes can I run as specials?",
  "Log 2kg chicken as wasted",
  "Show me tomorrow's prep list",
  "Which vendors are overdue?"
];

const mockResponses: Record<string, string> = {
  "cilantro": "You have 2.5 bunches of cilantro (0.5 lbs). That's enough for ~15 taco orders. Par level is 5 bunches — reorder scheduled for tomorrow's delivery.",
  "specials": "You're overstocked on cremini mushrooms (8kg) and bell peppers (3kg). Suggested special: Mushroom & Pepper Fajitas (uses 200g mushrooms, 150g peppers per serving).",
  "waste": "Logged 2kg chicken as waste. Updated inventory: Current stock now 23.5kg. Reason logged as 'spoilage'. Would you like me to adjust tomorrow's prep quantities?",
  "prep": "Tomorrow's prep list includes: 20x burger patties (35 min), 15x fry portions (25 min), and 8x salad prep (15 min). Total estimated time: 75 minutes.",
  "vendors": "Sysco delivery is 1 day overdue (Invoice SYS-2024-001). Fresh Valley Produce has a delivery scheduled for tomorrow. Restaurant Depot last delivered on schedule."
};

export function ChatInterface({ variant = 'withTools', onClose }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      type: 'ai',
      content: "Hi! I'm your AI kitchen assistant. Ask me about inventory, prep lists, or vendor deliveries. How can I help you today?",
      timestamp: new Date().toISOString(),
      suggestions: suggestedPrompts.slice(0, 3)
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (content: string) => {
    if (!content.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      type: 'user',
      content: content.trim(),
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const key = Object.keys(mockResponses).find(k => 
        content.toLowerCase().includes(k)
      );
      
      const response = key ? mockResponses[key] : 
        "I understand you're asking about kitchen operations. Let me check our current data and get back to you with specific details.";

      const aiMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        type: 'ai',
        content: response,
        timestamp: new Date().toISOString(),
        suggestions: key ? [] : suggestedPrompts.slice(0, 2)
      };

      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const handleSuggestionClick = (suggestion: string) => {
    handleSendMessage(suggestion);
  };

  return (
    <div className="flex flex-col h-full bg-surface rounded-lg shadow-dialog border border-border">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center space-x-2">
          <Bot className="h-5 w-5 text-accent" />
          <h3 className="font-medium">AI Kitchen Assistant</h3>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="text-textMuted hover:text-text transition-colors"
          >
            ×
          </button>
        )}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 min-h-0">
        {messages.map((message) => (
          <div key={message.id} className="animate-fade-in">
            <div className={`flex items-start space-x-3 ${
              message.type === 'user' ? 'flex-row-reverse space-x-reverse' : ''
            }`}>
              <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                message.type === 'user' 
                  ? 'bg-primary text-white' 
                  : 'bg-accent text-white'
              }`}>
                {message.type === 'user' ? (
                  <User className="h-4 w-4" />
                ) : (
                  <Bot className="h-4 w-4" />
                )}
              </div>
              
              <div className={`flex-1 min-w-0 ${
                message.type === 'user' ? 'text-right' : ''
              }`}>
                <div className={`inline-block p-3 rounded-lg max-w-[80%] ${
                  message.type === 'user'
                    ? 'bg-primary text-white'
                    : 'bg-surfaceAlt text-text'
                }`}>
                  <p className="text-sm">{message.content}</p>
                </div>
                
                {message.suggestions && message.suggestions.length > 0 && (
                  <div className="mt-2 space-y-1">
                    <div className="flex items-center space-x-1 text-xs text-textMuted">
                      <Lightbulb className="h-3 w-3" />
                      <span>Suggestions:</span>
                    </div>
                    {message.suggestions.map((suggestion, index) => (
                      <button
                        key={index}
                        onClick={() => handleSuggestionClick(suggestion)}
                        className="block text-left text-xs text-accent hover:text-accentHover transition-colors border border-accent/20 rounded-md px-2 py-1 mb-1"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
        
        {isTyping && (
          <div className="flex items-start space-x-3 animate-fade-in">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-accent text-white flex items-center justify-center">
              <Bot className="h-4 w-4" />
            </div>
            <div className="bg-surfaceAlt rounded-lg p-3">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-textMuted rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-textMuted rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                <div className="w-2 h-2 bg-textMuted rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t border-border">
        <div className="flex items-center space-x-2">
          <div className="flex-1 relative">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage(inputValue)}
              placeholder="Ask about inventory, prep lists, or vendors..."
              className="input pr-10"
              disabled={isTyping}
            />
            <button
              onClick={() => handleSendMessage(inputValue)}
              disabled={!inputValue.trim() || isTyping}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 text-textMuted hover:text-accent disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <Send className="h-4 w-4" />
            </button>
          </div>
          
          {variant === 'withTools' && (
            <button className="btn-secondary p-2">
              <Mic className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}