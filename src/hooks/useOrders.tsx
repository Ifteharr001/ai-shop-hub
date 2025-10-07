import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

export interface Order {
  id: string;
  user_id: string;
  customer_name: string;
  customer_phone: string | null;
  customer_address: string;
  product_name: string;
  product_size: string | null;
  quantity: number;
  total_amount: number | null;
  source: string;
  status: string;
  payment_status: string;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export const useOrders = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        setLoading(false);
        return;
      }

      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;

      setOrders(data || []);
    } catch (error: any) {
      console.error('Error fetching orders:', error);
      toast({
        title: 'ত্রুটি',
        description: 'অর্ডার লোড করতে সমস্যা হয়েছে',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const updateOrderStatus = async (orderId: string, status: string) => {
    try {
      const { error } = await supabase
        .from('orders')
        .update({ status })
        .eq('id', orderId);

      if (error) throw error;

      toast({
        title: '✅ স্ট্যাটাস আপডেট হয়েছে',
        description: `অর্ডার স্ট্যাটাস ${status} এ পরিবর্তন করা হয়েছে`,
      });

      await fetchOrders();
    } catch (error: any) {
      console.error('Error updating order:', error);
      toast({
        title: 'ত্রুটি',
        description: 'স্ট্যাটাস আপডেট করতে সমস্যা হয়েছে',
        variant: 'destructive',
      });
    }
  };

  const updatePaymentStatus = async (orderId: string, paymentStatus: string) => {
    try {
      const { error } = await supabase
        .from('orders')
        .update({ payment_status: paymentStatus })
        .eq('id', orderId);

      if (error) throw error;

      toast({
        title: '✅ পেমেন্ট স্ট্যাটাস আপডেট হয়েছে',
        description: `পেমেন্ট স্ট্যাটাস ${paymentStatus} এ পরিবর্তন করা হয়েছে`,
      });

      await fetchOrders();
    } catch (error: any) {
      console.error('Error updating payment status:', error);
      toast({
        title: 'ত্রুটি',
        description: 'পেমেন্ট স্ট্যাটাস আপডেট করতে সমস্যা হয়েছে',
        variant: 'destructive',
      });
    }
  };

  const deleteOrder = async (orderId: string) => {
    try {
      const { error } = await supabase
        .from('orders')
        .delete()
        .eq('id', orderId);

      if (error) throw error;

      toast({
        title: '✅ অর্ডার মুছে ফেলা হয়েছে',
        description: 'অর্ডারটি সফলভাবে মুছে ফেলা হয়েছে',
      });

      await fetchOrders();
    } catch (error: any) {
      console.error('Error deleting order:', error);
      toast({
        title: 'ত্রুটি',
        description: 'অর্ডার মুছতে সমস্যা হয়েছে',
        variant: 'destructive',
      });
    }
  };

  return {
    orders,
    loading,
    fetchOrders,
    updateOrderStatus,
    updatePaymentStatus,
    deleteOrder,
  };
};
