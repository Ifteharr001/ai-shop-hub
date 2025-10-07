import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAIReply } from './useAIReply';
import { useProducts } from './useProducts';
import { useToast } from '@/hooks/use-toast';

interface Message {
  id: string;
  type: 'customer' | 'ai';
  message: string;
  timestamp: string;
  orderInfo?: any;
}

interface ConversationState {
  customer_name?: string;
  product_name?: string;
  product_size?: string;
  quantity?: number;
  delivery_address?: string;
  phone_number?: string;
  is_complete: boolean;
}

export const useConversation = (customerPhone: string, platform: string = 'messenger') => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [conversationState, setConversationState] = useState<ConversationState | null>(null);
  const [orderCreated, setOrderCreated] = useState(false);
  const { generateReply, isGenerating } = useAIReply();
  const { products } = useProducts();
  const { toast } = useToast();

  useEffect(() => {
    loadConversationState();
    loadMessages();
  }, [customerPhone, platform]);

  const loadConversationState = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { data } = await supabase
      .from('conversation_state')
      .select('*')
      .eq('user_id', user.id)
      .eq('customer_phone', customerPhone)
      .eq('platform', platform)
      .maybeSingle();

    if (data) {
      setConversationState(data);
    }
  };

  const loadMessages = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { data } = await supabase
      .from('customer_messages')
      .select('*')
      .eq('user_id', user.id)
      .eq('customer_phone', customerPhone)
      .eq('platform', platform)
      .order('created_at', { ascending: true });

    if (data) {
      const formattedMessages: Message[] = [];
      data.forEach((msg) => {
        formattedMessages.push({
          id: `${msg.id}-customer`,
          type: 'customer',
          message: msg.message_text,
          timestamp: new Date(msg.created_at).toLocaleTimeString(),
        });
        if (msg.ai_reply) {
          formattedMessages.push({
            id: `${msg.id}-ai`,
            type: 'ai',
            message: msg.ai_reply,
            timestamp: new Date(msg.created_at).toLocaleTimeString(),
          });
        }
      });
      setMessages(formattedMessages);
    }
  };

  const sendMessage = async (messageText: string) => {
    // Add customer message
    const customerMsg: Message = {
      id: `temp-${Date.now()}`,
      type: 'customer',
      message: messageText,
      timestamp: new Date().toLocaleTimeString(),
    };
    setMessages((prev) => [...prev, customerMsg]);

    // Generate AI reply
    const response = await generateReply(messageText, products, platform, customerPhone);

    if (response) {
      // Add AI message
      const aiMsg: Message = {
        id: `ai-${Date.now()}`,
        type: 'ai',
        message: response.reply,
        timestamp: new Date().toLocaleTimeString(),
        orderInfo: response.conversationState,
      };
      setMessages((prev) => [...prev, aiMsg]);

      // Update conversation state
      if (response.conversationState) {
        setConversationState(response.conversationState);
      }

      // Check if order was created
      if (response.orderCreated && !orderCreated) {
        setOrderCreated(true);
        toast({
          title: '✅ অর্ডার তৈরি হয়েছে!',
          description: 'অর্ডারটি সফলভাবে সিস্টেমে যুক্ত করা হয়েছে।',
        });
      }
    }

    await loadConversationState();
  };

  return {
    messages,
    conversationState,
    orderCreated,
    sendMessage,
    isGenerating,
  };
};
