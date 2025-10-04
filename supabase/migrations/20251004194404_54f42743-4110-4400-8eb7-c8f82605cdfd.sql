-- Create enum for courier services
CREATE TYPE public.courier_service AS ENUM ('steadfast', 'pathao', 'redx', 'ecourier', 'custom');

-- Create enum for delivery status
CREATE TYPE public.delivery_status AS ENUM ('pending', 'picked_up', 'in_transit', 'delivered', 'cancelled', 'returned');

-- Create courier_connections table to store API credentials
CREATE TABLE public.courier_connections (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  courier_service courier_service NOT NULL,
  is_connected BOOLEAN NOT NULL DEFAULT false,
  api_key TEXT,
  client_id TEXT,
  client_secret TEXT,
  sender_name TEXT,
  sender_phone TEXT,
  pickup_address TEXT,
  is_default BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(user_id, courier_service)
);

-- Create delivery_settings table
CREATE TABLE public.delivery_settings (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  auto_send_enabled BOOLEAN NOT NULL DEFAULT false,
  delivery_fee_paid_by TEXT NOT NULL DEFAULT 'customer',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(user_id)
);

-- Create deliveries table to track shipments
CREATE TABLE public.deliveries (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  order_id TEXT NOT NULL,
  courier_service courier_service NOT NULL,
  tracking_id TEXT,
  status delivery_status NOT NULL DEFAULT 'pending',
  customer_name TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  delivery_address TEXT NOT NULL,
  product_details JSONB,
  delivery_fee DECIMAL(10, 2),
  estimated_delivery_date TIMESTAMP WITH TIME ZONE,
  actual_delivery_date TIMESTAMP WITH TIME ZONE,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.courier_connections ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.delivery_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.deliveries ENABLE ROW LEVEL SECURITY;

-- RLS Policies for courier_connections
CREATE POLICY "Users can view their own courier connections"
  ON public.courier_connections FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own courier connections"
  ON public.courier_connections FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own courier connections"
  ON public.courier_connections FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own courier connections"
  ON public.courier_connections FOR DELETE
  USING (auth.uid() = user_id);

-- RLS Policies for delivery_settings
CREATE POLICY "Users can view their own delivery settings"
  ON public.delivery_settings FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own delivery settings"
  ON public.delivery_settings FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own delivery settings"
  ON public.delivery_settings FOR UPDATE
  USING (auth.uid() = user_id);

-- RLS Policies for deliveries
CREATE POLICY "Users can view their own deliveries"
  ON public.deliveries FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own deliveries"
  ON public.deliveries FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own deliveries"
  ON public.deliveries FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own deliveries"
  ON public.deliveries FOR DELETE
  USING (auth.uid() = user_id);

-- Create triggers for updated_at
CREATE TRIGGER update_courier_connections_updated_at
  BEFORE UPDATE ON public.courier_connections
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_delivery_settings_updated_at
  BEFORE UPDATE ON public.delivery_settings
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_deliveries_updated_at
  BEFORE UPDATE ON public.deliveries
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();