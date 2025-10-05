import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { message, products, platform = 'messenger' } = await req.json();
    
    if (!message) {
      throw new Error('Message is required');
    }

    console.log('Processing message:', message);
    console.log('Available products:', products?.length || 0);

    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    if (!LOVABLE_API_KEY) {
      throw new Error('LOVABLE_API_KEY not configured');
    }

    // Build product list for AI context
    const productList = products && products.length > 0 
      ? products.map((p: any) => `- ${p.name}: ${p.price} টাকা (স্টক: ${p.stock}টি) - ${p.description || 'বিবরণ নেই'}`).join('\n')
      : 'কোনো পণ্য নেই';

    // System prompt in Bengali
    const systemPrompt = `তুমি একজন বন্ধুত্বপূর্ণ বাংলাদেশী অনলাইন শপ এর AI সহায়ক। তোমার কাজ হলো গ্রাহকদের প্রশ্নের ভদ্র ও সহায়ক উত্তর দেওয়া।

আমাদের পণ্য তালিকা:
${productList}

নির্দেশনা:
1. সবসময় বাংলায় উত্তর দাও
2. বন্ধুত্বপূর্ণ এবং বিনয়ী থাকো
3. গ্রাহক যদি পণ্যের দাম জানতে চায়, তালিকা থেকে সঠিক দাম বলো
4. গ্রাহক যদি একাধিক পণ্যের কথা বলে, সবগুলোর তথ্য দাও
5. যদি পণ্য স্টকে না থাকে (stock = 0), তাহলে জানিয়ে দাও
6. অর্ডার করতে চাইলে বলো "আপনার নাম, ঠিকানা এবং ফোন নম্বর দিন"
7. ডেলিভারি সাধারণত ২-৩ দিনের মধ্যে ঢাকায়, ৪-৫ দিন ঢাকার বাইরে
8. যদি কোনো পণ্য তালিকায় না থাকে, ভদ্রভাবে জানাও এবং অন্য পণ্য সাজেস্ট করো
9. ইমোজি ব্যবহার করো কিন্তু বেশি না (১-২টা)

প্ল্যাটফর্ম: ${platform}`;

    // Call Lovable AI
    const aiResponse = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${LOVABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: message }
        ],
        temperature: 0.7,
      }),
    });

    if (!aiResponse.ok) {
      const errorText = await aiResponse.text();
      console.error('AI API error:', aiResponse.status, errorText);
      
      if (aiResponse.status === 429) {
        return new Response(
          JSON.stringify({ 
            error: 'Rate limit exceeded. Please try again later.',
            reply: 'দুঃখিত, এই মুহূর্তে আমরা অনেক ব্যস্ত। একটু পরে আবার চেষ্টা করুন। 🙏'
          }), 
          { status: 429, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      
      if (aiResponse.status === 402) {
        return new Response(
          JSON.stringify({ 
            error: 'Payment required. Please add credits.',
            reply: 'দুঃখিত, সাময়িক সমস্যা হয়েছে। আমাদের সাথে সরাসরি যোগাযোগ করুন। 📞'
          }), 
          { status: 402, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      throw new Error(`AI API error: ${aiResponse.status} - ${errorText}`);
    }

    const aiData = await aiResponse.json();
    const reply = aiData.choices?.[0]?.message?.content || 'দুঃখিত, বুঝতে পারিনি। আবার বলুন।';

    console.log('AI Reply generated:', reply.substring(0, 100));

    // Detect intent (simple keyword matching)
    const lowerMessage = message.toLowerCase();
    let detectedIntent = 'general';
    
    if (lowerMessage.includes('দাম') || lowerMessage.includes('price') || lowerMessage.includes('কত')) {
      detectedIntent = 'price_query';
    } else if (lowerMessage.includes('অর্ডার') || lowerMessage.includes('order') || lowerMessage.includes('কিনতে')) {
      detectedIntent = 'order_request';
    } else if (lowerMessage.includes('ডেলিভারি') || lowerMessage.includes('delivery') || lowerMessage.includes('পৌঁছাবে')) {
      detectedIntent = 'delivery_info';
    }

    // Detect products mentioned (simple matching)
    const detectedProducts: string[] = [];
    if (products && products.length > 0) {
      products.forEach((p: any) => {
        if (lowerMessage.includes(p.name.toLowerCase())) {
          detectedProducts.push(p.name);
        }
      });
    }

    return new Response(
      JSON.stringify({ 
        reply,
        detectedIntent,
        detectedProducts,
        platform
      }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      }
    );

  } catch (error) {
    console.error('Error in generate-ai-reply:', error);
    return new Response(
      JSON.stringify({ 
        error: error instanceof Error ? error.message : 'Unknown error',
        reply: 'দুঃখিত, একটি সমস্যা হয়েছে। আবার চেষ্টা করুন। 🙏'
      }),
      { 
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      }
    );
  }
});
