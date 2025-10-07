-- Create orders table for AI-collected orders
CREATE TABLE IF NOT EXISTS public.orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  customer_name TEXT NOT NULL,
  customer_phone TEXT,
  customer_address TEXT NOT NULL,
  product_name TEXT NOT NULL,
  product_size TEXT,
  quantity INTEGER NOT NULL DEFAULT 1,
  total_amount DECIMAL(10, 2),
  source TEXT NOT NULL CHECK (source IN ('messenger', 'whatsapp', 'instagram')),
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'shipped', 'delivered', 'cancelled')),
  payment_status TEXT DEFAULT 'pending' CHECK (payment_status IN ('pending', 'paid', 'failed')),
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Create conversation_state table to track multi-turn order collection
CREATE TABLE IF NOT EXISTS public.conversation_state (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  customer_phone TEXT NOT NULL,
  platform TEXT NOT NULL CHECK (platform IN ('messenger', 'whatsapp', 'instagram')),
  customer_name TEXT,
  product_name TEXT,
  product_size TEXT,
  quantity INTEGER,
  delivery_address TEXT,
  phone_number TEXT,
  is_complete BOOLEAN NOT NULL DEFAULT FALSE,
  last_updated TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(user_id, customer_phone, platform)
);

-- Enable RLS
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.conversation_state ENABLE ROW LEVEL SECURITY;

-- RLS Policies for orders
CREATE POLICY "Users can view their own orders"
  ON public.orders FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own orders"
  ON public.orders FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own orders"
  ON public.orders FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own orders"
  ON public.orders FOR DELETE
  USING (auth.uid() = user_id);

-- RLS Policies for conversation_state
CREATE POLICY "Users can view their own conversation state"
  ON public.conversation_state FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own conversation state"
  ON public.conversation_state FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own conversation state"
  ON public.conversation_state FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own conversation state"
  ON public.conversation_state FOR DELETE
  USING (auth.uid() = user_id);

-- Add triggers for updated_at
CREATE TRIGGER update_orders_updated_at
  BEFORE UPDATE ON public.orders
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_conversation_state_updated_at
  BEFORE UPDATE ON public.conversation_state
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();