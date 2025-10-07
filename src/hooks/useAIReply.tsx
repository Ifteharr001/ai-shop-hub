import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Product } from "./useProducts";

export const useAIReply = () => {
  const [isGenerating, setIsGenerating] = useState(false);
  const { toast } = useToast();

  const generateReply = async (message: string, products: Product[], platform: string = 'messenger', customerPhone?: string) => {
    setIsGenerating(true);
    
    try {
      const { data, error } = await supabase.functions.invoke('generate-ai-reply', {
        body: {
          message,
          products: products.map(p => ({
            name: p.name,
            price: p.price,
            stock: p.stock,
            description: p.description
          })),
          platform,
          customerPhone
        }
      });

      if (error) {
        console.error('AI Reply Error:', error);
        throw error;
      }

      // Save to database
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        await supabase.from('customer_messages').insert({
          user_id: user.id,
          platform,
          message_text: message,
          ai_reply: data.reply,
          detected_intent: data.detectedIntent,
          detected_products: data.detectedProducts
        });
      }

      return data;
    } catch (error: any) {
      console.error('Error generating AI reply:', error);
      
      let errorMessage = 'AI উত্তর তৈরি করতে সমস্যা হয়েছে';
      
      if (error.message?.includes('Rate limit')) {
        errorMessage = 'অনেক বেশি রিকোয়েস্ট। একটু পরে চেষ্টা করুন।';
      } else if (error.message?.includes('Payment required')) {
        errorMessage = 'ক্রেডিট শেষ হয়ে গেছে। সেটিংস থেকে যোগ করুন।';
      }
      
      toast({
        title: "ত্রুটি",
        description: errorMessage,
        variant: "destructive",
      });
      
      return {
        reply: 'দুঃখিত, একটি সমস্যা হয়েছে। আবার চেষ্টা করুন। 🙏',
        detectedIntent: 'error',
        detectedProducts: []
      };
    } finally {
      setIsGenerating(false);
    }
  };

  return {
    generateReply,
    isGenerating
  };
};
