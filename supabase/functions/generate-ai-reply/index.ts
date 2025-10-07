import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.58.0';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { message, products, platform = 'messenger', customerPhone } = await req.json();
    
    const authHeader = req.headers.get('Authorization')!;
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_ANON_KEY') ?? '',
      { global: { headers: { Authorization: authHeader } } }
    );
    
    const { data: { user } } = await supabaseClient.auth.getUser();
    
    if (!message || !user) {
      throw new Error('Message and authentication are required');
    }

    console.log('Processing message:', message);
    console.log('Available products:', products?.length || 0);
    console.log('Customer phone:', customerPhone);

    // Get or create conversation state
    let conversationState = null;
    if (customerPhone) {
      const { data: existingState } = await supabaseClient
        .from('conversation_state')
        .select('*')
        .eq('user_id', user.id)
        .eq('customer_phone', customerPhone)
        .eq('platform', platform)
        .maybeSingle();
      
      conversationState = existingState;
    }

    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    if (!LOVABLE_API_KEY) {
      throw new Error('LOVABLE_API_KEY not configured');
    }

    // Build product list for AI context
    const productList = products && products.length > 0 
      ? products.map((p: any) => `- ${p.name}: ${p.price} টাকা (স্টক: ${p.stock}টি) - ${p.description || 'বিবরণ নেই'}`).join('\n')
      : 'কোনো পণ্য নেই';

    // System prompt in Bengali with order collection
    const currentStateInfo = conversationState ? `
বর্তমান অর্ডার তথ্য:
- নাম: ${conversationState.customer_name || 'নেই'}
- পণ্য: ${conversationState.product_name || 'নেই'}
- সাইজ: ${conversationState.product_size || 'নেই'}
- পরিমাণ: ${conversationState.quantity || 'নেই'}
- ঠিকানা: ${conversationState.delivery_address || 'নেই'}
- ফোন: ${conversationState.phone_number || 'নেই'}
` : '';

    const systemPrompt = `তুমি একজন বন্ধুত্বপূর্ণ বাংলাদেশী অনলাইন শপ এর AI সহায়ক। তোমার কাজ হলো গ্রাহকদের প্রশ্নের উত্তর দেওয়া এবং অর্ডার সংগ্রহ করা।

আমাদের পণ্য তালিকা:
${productList}

${currentStateInfo}

নির্দেশনা:
1. সবসময় বাংলায় উত্তর দাও
2. বন্ধুত্বপূর্ণ এবং বিনয়ী থাকো
3. গ্রাহক যদি পণ্যের দাম জানতে চায়, তালিকা থেকে সঠিক দাম বলো
4. গ্রাহক যদি একাধিক পণ্যের কথা বলে, সবগুলোর তথ্য দাও
5. যদি পণ্য স্টকে না থাকে (stock = 0), তাহলে জানিয়ে দাও

**অর্ডার সংগ্রহ (CRITICAL):**
6. যদি গ্রাহক অর্ডার করতে চায় ("কিনতে চাই", "অর্ডার করব", "I want to buy" ইত্যাদি), তাহলে ধাপে ধাপে তথ্য সংগ্রহ করো:
   - প্রথমে: "আপনার নাম কি?"
   - তারপর: "কোন পণ্য কিনতে চান? সাইজ কি?"
   - তারপর: "কতটি নিবেন?"
   - তারপর: "আপনার সম্পূর্ণ ঠিকানা দিন"
   - শেষে: "আপনার ফোন নম্বর দিন"

7. যদি গ্রাহক একসাথে সব তথ্য দেয় (যেমন: "আমি রফি, ২টি কালো হুডি চাই, ধানমন্ডি ঢাকা, ০১৭১১১১১১১১"), তাহলে সেটি গ্রহণ করো এবং নিশ্চিত করো: "ধন্যবাদ রফি! আপনার ২টি কালো হুডি ধানমন্ডি ঢাকায় পাঠানো হবে। আমরা শীঘ্রই আপনার সাথে যোগাযোগ করব 🎉"

8. সব তথ্য পাওয়ার পর, সুন্দর নিশ্চিতকরণ বার্তা দাও

9. ডেলিভারি সাধারণত ২-৩ দিনের মধ্যে ঢাকায়, ৪-৫ দিন ঢাকার বাইরে
10. ইমোজি ব্যবহার করো কিন্তু বেশি না (১-২টা)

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

    // Detect intent and extract order information
    const lowerMessage = message.toLowerCase();
    let detectedIntent = 'general';
    
    // Extract order information from message
    const extractedInfo: any = {};
    
    if (lowerMessage.includes('দাম') || lowerMessage.includes('price') || lowerMessage.includes('কত')) {
      detectedIntent = 'price_query';
    } else if (lowerMessage.includes('অর্ডার') || lowerMessage.includes('order') || lowerMessage.includes('কিনতে') || lowerMessage.includes('buy') || lowerMessage.includes('চাই')) {
      detectedIntent = 'order_request';
      
      // Try to extract name (common patterns)
      const namePatterns = [/আমি\s+(\S+)/, /নাম\s+(\S+)/, /i am\s+(\w+)/i, /my name is\s+(\w+)/i];
      for (const pattern of namePatterns) {
        const match = message.match(pattern);
        if (match) {
          extractedInfo.customer_name = match[1];
          break;
        }
      }
      
      // Try to extract quantity
      const qtyPatterns = [/(\d+)\s*টি/, /(\d+)\s*pcs/i, /(\d+)\s*piece/i];
      for (const pattern of qtyPatterns) {
        const match = message.match(pattern);
        if (match) {
          extractedInfo.quantity = parseInt(match[1]);
          break;
        }
      }
      
      // Try to extract phone
      const phonePattern = /(\d{11})/;
      const phoneMatch = message.match(phonePattern);
      if (phoneMatch) {
        extractedInfo.phone_number = phoneMatch[1];
      }
      
      // Try to extract address (look for common location names)
      const addressPatterns = [/ঠিকানা[:\s]+([^\n]+)/, /address[:\s]+([^\n]+)/i, /(ধানমন্ডি|মিরপুর|গুলশান|বনানী|মহাখালী|উত্তরা)/i];
      for (const pattern of addressPatterns) {
        const match = message.match(pattern);
        if (match) {
          extractedInfo.delivery_address = match[1] || match[0];
          break;
        }
      }
      
      // Detect products mentioned
      if (products && products.length > 0) {
        products.forEach((p: any) => {
          if (lowerMessage.includes(p.name.toLowerCase())) {
            extractedInfo.product_name = p.name;
          }
        });
      }
      
    } else if (lowerMessage.includes('ডেলিভারি') || lowerMessage.includes('delivery') || lowerMessage.includes('পৌঁছাবে')) {
      detectedIntent = 'delivery_info';
    }

    // Update conversation state if we have customerPhone
    if (customerPhone && detectedIntent === 'order_request') {
      const updatedState = {
        user_id: user.id,
        customer_phone: customerPhone,
        platform,
        ...conversationState,
        ...extractedInfo,
        last_updated: new Date().toISOString()
      };
      
      // Check if order is complete
      const isComplete = !!(
        updatedState.customer_name &&
        updatedState.product_name &&
        updatedState.quantity &&
        updatedState.delivery_address &&
        updatedState.phone_number
      );
      
      updatedState.is_complete = isComplete;
      
      // Upsert conversation state
      await supabaseClient
        .from('conversation_state')
        .upsert(updatedState, {
          onConflict: 'user_id,customer_phone,platform'
        });
      
      // If complete, create order automatically
      if (isComplete) {
        console.log('Order complete! Creating order...');
        
        // Find product price
        const product = products?.find((p: any) => p.name === updatedState.product_name);
        const totalAmount = product ? product.price * updatedState.quantity : null;
        
        const { error: orderError } = await supabaseClient
          .from('orders')
          .insert({
            user_id: user.id,
            customer_name: updatedState.customer_name,
            customer_phone: updatedState.phone_number,
            customer_address: updatedState.delivery_address,
            product_name: updatedState.product_name,
            product_size: updatedState.product_size || null,
            quantity: updatedState.quantity,
            total_amount: totalAmount,
            source: platform,
            status: 'pending',
            payment_status: 'pending'
          });
        
        if (orderError) {
          console.error('Error creating order:', orderError);
        } else {
          console.log('✅ Order created successfully!');
          
          // Clear conversation state
          await supabaseClient
            .from('conversation_state')
            .delete()
            .eq('user_id', user.id)
            .eq('customer_phone', customerPhone)
            .eq('platform', platform);
        }
      }
      
      conversationState = updatedState;
    }

    // Detect products mentioned (for non-order intents)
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
        platform,
        conversationState,
        orderCreated: conversationState?.is_complete || false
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
