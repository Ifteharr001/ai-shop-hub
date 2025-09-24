import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';
import { 
  Send, 
  Calendar, 
  Users, 
  Eye, 
  BarChart3, 
  Download, 
  Trash2, 
  RefreshCw,
  MessageSquare,
  TrendingUp,
  AlertCircle,
  CheckCircle
} from 'lucide-react';

const BroadcastMessages = () => {
  const { toast } = useToast();
  const [broadcastTitle, setBroadcastTitle] = useState('');
  const [messageContent, setMessageContent] = useState('');
  const [audience, setAudience] = useState('');
  const [scheduleOption, setScheduleOption] = useState('now');
  const [scheduleDate, setScheduleDate] = useState('');
  const [scheduleTime, setScheduleTime] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [sendingProgress, setSendingProgress] = useState(0);

  // Mock data for previous broadcasts
  const previousBroadcasts = [
    {
      id: 1,
      title: 'New Product Launch',
      messagePreview: 'Exciting news! We are launching our new premium...',
      audience: 'All Customers',
      sentDate: '2024-01-15 14:30',
      status: 'Sent',
      delivered: 1248,
      opened: 892,
      clicked: 156
    },
    {
      id: 2,
      title: 'Payment Reminder',
      messagePreview: 'Hi there! This is a friendly reminder about your...',
      audience: 'Pending Orders',
      sentDate: '2024-01-14 10:15',
      status: 'Sent',
      delivered: 324,
      opened: 187,
      clicked: 45
    },
    {
      id: 3,
      title: 'Holiday Sale',
      messagePreview: 'Celebrate the holidays with our biggest sale of...',
      audience: 'Paid Customers',
      sentDate: '2024-01-20 16:00',
      status: 'Scheduled',
      delivered: 0,
      opened: 0,
      clicked: 0
    }
  ];

  // Analytics data
  const analytics = {
    totalBroadcasts: 25,
    avgOpenRate: 68.5,
    avgClickRate: 12.3,
    failedDeliveries: 15
  };

  const handleSendBroadcast = async () => {
    if (!broadcastTitle || !messageContent || !audience) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }

    setIsSending(true);
    setSendingProgress(0);

    // Simulate sending progress
    const interval = setInterval(() => {
      setSendingProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsSending(false);
          toast({
            title: "Success",
            description: "✅ Broadcast sent successfully",
          });
          // Reset form
          setBroadcastTitle('');
          setMessageContent('');
          setAudience('');
          setScheduleOption('now');
          setScheduleDate('');
          setScheduleTime('');
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Sent':
        return <Badge className="bg-green-100 text-green-800">Sent</Badge>;
      case 'Scheduled':
        return <Badge className="bg-yellow-100 text-yellow-800">Scheduled</Badge>;
      case 'Failed':
        return <Badge className="bg-red-100 text-red-800">Failed</Badge>;
      default:
        return <Badge className="bg-gray-100 text-gray-800">{status}</Badge>;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">📢 Broadcast Messages</h1>
          <p className="text-gray-600">Send targeted messages to your customers</p>
        </div>

        {/* Section 1: Create Broadcast */}
        <Card className="bg-white rounded-2xl shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageSquare className="w-5 h-5" />
              Create New Broadcast
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Broadcast Title *</label>
                <Input
                  placeholder="Enter broadcast title"
                  value={broadcastTitle}
                  onChange={(e) => setBroadcastTitle(e.target.value)}
                  className="focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Select Audience *</label>
                <Select value={audience} onValueChange={setAudience}>
                  <SelectTrigger className="focus:ring-2 focus:ring-blue-500">
                    <SelectValue placeholder="Choose your audience" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Customers</SelectItem>
                    <SelectItem value="pending">Pending Orders</SelectItem>
                    <SelectItem value="paid">Paid Customers</SelectItem>
                    <SelectItem value="custom">Custom Segment</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Message Content *</label>
              <Textarea
                placeholder="Type your message here... (Emoji picker available)"
                value={messageContent}
                onChange={(e) => setMessageContent(e.target.value)}
                className="min-h-[120px] focus:ring-2 focus:ring-blue-500"
              />
              <p className="text-sm text-gray-500">{messageContent.length}/1000 characters</p>
            </div>

            <div className="space-y-4">
              <label className="text-sm font-medium text-gray-700">Schedule Options</label>
              <div className="flex gap-6">
                <label className="flex items-center space-x-2">
                  <input
                    type="radio"
                    name="schedule"
                    value="now"
                    checked={scheduleOption === 'now'}
                    onChange={(e) => setScheduleOption(e.target.value)}
                    className="w-4 h-4 text-blue-600"
                  />
                  <span>Send Now</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input
                    type="radio"
                    name="schedule"
                    value="later"
                    checked={scheduleOption === 'later'}
                    onChange={(e) => setScheduleOption(e.target.value)}
                    className="w-4 h-4 text-blue-600"
                  />
                  <span>Schedule Later</span>
                </label>
              </div>

              {scheduleOption === 'later' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Date</label>
                    <Input
                      type="date"
                      value={scheduleDate}
                      onChange={(e) => setScheduleDate(e.target.value)}
                      className="focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Time</label>
                    <Input
                      type="time"
                      value={scheduleTime}
                      onChange={(e) => setScheduleTime(e.target.value)}
                      className="focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
              )}
            </div>

            {isSending && (
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Sending broadcast...</span>
                  <span>{sendingProgress}%</span>
                </div>
                <Progress value={sendingProgress} className="w-full" />
              </div>
            )}

            <Button
              onClick={handleSendBroadcast}
              disabled={isSending}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-xl py-3 text-lg font-semibold"
            >
              {isSending ? (
                <>
                  <RefreshCw className="w-5 h-5 mr-2 animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send className="w-5 h-5 mr-2" />
                  Send Broadcast
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Section 3: Analytics Summary */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="bg-white rounded-2xl shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Broadcasts</p>
                <p className="text-3xl font-bold text-gray-900">{analytics.totalBroadcasts}</p>
              </div>
              <MessageSquare className="w-8 h-8 text-blue-600" />
            </div>
          </Card>
          <Card className="bg-white rounded-2xl shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Avg. Open Rate</p>
                <p className="text-3xl font-bold text-green-600">{analytics.avgOpenRate}%</p>
              </div>
              <Eye className="w-8 h-8 text-green-600" />
            </div>
          </Card>
          <Card className="bg-white rounded-2xl shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Avg. Click Rate</p>
                <p className="text-3xl font-bold text-purple-600">{analytics.avgClickRate}%</p>
              </div>
              <TrendingUp className="w-8 h-8 text-purple-600" />
            </div>
          </Card>
          <Card className="bg-white rounded-2xl shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Failed Deliveries</p>
                <p className="text-3xl font-bold text-red-600">{analytics.failedDeliveries}</p>
              </div>
              <AlertCircle className="w-8 h-8 text-red-600" />
            </div>
          </Card>
        </div>

        {/* Section 2: Previous Broadcasts */}
        <Card className="bg-white rounded-2xl shadow-md">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5" />
              Previous Broadcasts
            </CardTitle>
            <Button variant="outline" className="rounded-xl">
              <Download className="w-4 h-4 mr-2" />
              Download Report
            </Button>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>📜 Title</TableHead>
                    <TableHead>📝 Message Preview</TableHead>
                    <TableHead>🎯 Audience</TableHead>
                    <TableHead>📅 Sent Date/Time</TableHead>
                    <TableHead>📊 Status</TableHead>
                    <TableHead>📈 Results</TableHead>
                    <TableHead>🛠 Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {previousBroadcasts.map((broadcast) => (
                    <TableRow key={broadcast.id} className="hover:bg-gray-50">
                      <TableCell className="font-medium">{broadcast.title}</TableCell>
                      <TableCell className="text-gray-600 max-w-xs truncate">
                        {broadcast.messagePreview}
                      </TableCell>
                      <TableCell>{broadcast.audience}</TableCell>
                      <TableCell>{broadcast.sentDate}</TableCell>
                      <TableCell>{getStatusBadge(broadcast.status)}</TableCell>
                      <TableCell>
                        {broadcast.status === 'Sent' ? (
                          <div className="text-sm">
                            <div>📤 {broadcast.delivered} delivered</div>
                            <div>👁 {broadcast.opened} opened</div>
                            <div>🖱 {broadcast.clicked} clicked</div>
                          </div>
                        ) : (
                          <span className="text-gray-400">-</span>
                        )}
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" className="rounded-xl">
                            <RefreshCw className="w-4 h-4" />
                          </Button>
                          <Button size="sm" variant="outline" className="rounded-xl">
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button size="sm" variant="outline" className="rounded-xl text-red-600 hover:text-red-700">
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default BroadcastMessages;