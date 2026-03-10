// 📁 src/pages/lawyerDashboard/Notifications.jsx
import { useState, useEffect, useMemo, useRef } from 'react';
import io from 'socket.io-client';
import { 
  Bell, 
  Calendar, 
  FileText, 
  AlertCircle, 
  Clock,
  Trash2,
  ExternalLink,
  User,
  Scale,
  MessageSquare,
  DollarSign,
  Settings,
  X,
  Check,
  Filter,
  Volume2,
  VolumeX,
  Zap,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Search,
  Eye,
  Layers,
  AlertTriangle,
  Wifi,
  WifiOff,
  Radio
} from 'lucide-react';

function Notifications() {
  // State Management
  const [notifications, setNotifications] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [selectedNotifications, setSelectedNotifications] = useState([]);
  const [expandedNotification, setExpandedNotification] = useState(null);
  const [viewMode, setViewMode] = useState('list');
  const [autoMarkAsRead, setAutoMarkAsRead] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [aiInsightsEnabled, setAiInsightsEnabled] = useState(true);
  const [socketConnected, setSocketConnected] = useState(false);
  const [realTimeEnabled, setRealTimeEnabled] = useState(true);
  const [unreadCount, setUnreadCount] = useState(0);
  
  const [stats, setStats] = useState({
    total: 0,
    unread: 0,
    today: 0,
    highPriority: 0,
    critical: 0,
    actionRequired: 0
  });

  // AI Assistant State
  const [aiAssistant, setAiAssistant] = useState({
    enabled: true,
    analyzing: false,
    insights: []
  });

  // Socket reference
  const socketRef = useRef(null);

  // Notification categories with clear colors
  const notificationCategories = {
    hearing: { 
      icon: Calendar, 
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
      borderColor: 'border-blue-300',
      label: 'Court Hearings',
      aiPriority: 'high'
    },
    document: { 
      icon: FileText, 
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-100',
      borderColor: 'border-emerald-300',
      label: 'Documents',
      aiPriority: 'high'
    },
    court: { 
      icon: Scale, 
      color: 'text-red-600',
      bgColor: 'bg-red-100',
      borderColor: 'border-red-300',
      label: 'Court Orders',
      aiPriority: 'critical'
    },
    client: { 
      icon: User, 
      color: 'text-violet-600',
      bgColor: 'bg-violet-100',
      borderColor: 'border-violet-300',
      label: 'Client Messages',
      aiPriority: 'medium'
    },
    billing: { 
      icon: DollarSign, 
      color: 'text-amber-600',
      bgColor: 'bg-amber-100',
      borderColor: 'border-amber-300',
      label: 'Billing',
      aiPriority: 'low'
    },
    system: { 
      icon: Settings, 
      color: 'text-slate-600',
      bgColor: 'bg-slate-100',
      borderColor: 'border-slate-300',
      label: 'System',
      aiPriority: 'low'
    },
    motion: {
      icon: MessageSquare,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
      borderColor: 'border-orange-300',
      label: 'Motions',
      aiPriority: 'high'
    }
  };

  // Initialize Socket.IO connection
  useEffect(() => {
    if (!realTimeEnabled) return;

    // Connect to Socket.IO server
    // In production, replace 'http://localhost:3001' with your actual server URL
    const socket = io('http://localhost:3001', {
      transports: ['websocket', 'polling'],
      reconnection: true,
      reconnectionAttempts: 5,
      reconnectionDelay: 1000,
    });

    socketRef.current = socket;

    // Connection event handlers
    socket.on('connect', () => {
      console.log('Socket.IO connected');
      setSocketConnected(true);
      
      // Join room for this user (you would use actual user ID in production)
      socket.emit('join', { userId: 'lawyer-123', role: 'lawyer' });
    });

    socket.on('disconnect', () => {
      console.log('Socket.IO disconnected');
      setSocketConnected(false);
    });

    socket.on('connect_error', (error) => {
      console.error('Socket.IO connection error:', error);
      setSocketConnected(false);
    });

    // Listen for new notifications
    socket.on('new_notification', (notification) => {
      console.log('New notification received:', notification);
      handleNewNotification(notification);
    });

    // Listen for notification updates
    socket.on('notification_update', (updatedNotification) => {
      console.log('Notification updated:', updatedNotification);
      updateNotification(updatedNotification);
    });

    // Listen for batch notifications
    socket.on('batch_notifications', (batch) => {
      console.log('Batch notifications received:', batch);
      handleBatchNotifications(batch);
    });

    // Listen for notification deletion
    socket.on('notification_deleted', (notificationId) => {
      console.log('Notification deleted:', notificationId);
      removeNotification(notificationId);
    });

    // Clean up on component unmount
    return () => {
      if (socket) {
        socket.disconnect();
      }
    };
  }, [realTimeEnabled]);

  // Handle new notification from socket
  const handleNewNotification = (notification) => {
    const newNotification = {
      ...notification,
      id: notification.id || `real-time-${Date.now()}`,
      timestamp: notification.timestamp || new Date().toISOString(),
      read: false
    };

    setNotifications(prev => [newNotification, ...prev]);
    
    // Play sound if enabled
    if (soundEnabled) {
      playNotificationSound();
    }

    // Show browser notification if allowed
    if (Notification.permission === 'granted') {
      showBrowserNotification(newNotification);
    }

    // Update unread count
    setUnreadCount(prev => prev + 1);
  };

  // Handle batch notifications
  const handleBatchNotifications = (batch) => {
    const formattedBatch = batch.map(notif => ({
      ...notif,
      id: notif.id || `batch-${Date.now()}-${Math.random()}`,
      timestamp: notif.timestamp || new Date().toISOString(),
      read: notif.read || false
    }));

    setNotifications(prev => [...formattedBatch, ...prev]);
  };

  // Update existing notification
  const updateNotification = (updatedNotification) => {
    setNotifications(prev => 
      prev.map(notif => 
        notif.id === updatedNotification.id ? { ...notif, ...updatedNotification } : notif
      )
    );
  };

  // Remove notification
  const removeNotification = (notificationId) => {
    setNotifications(prev => prev.filter(notif => notif.id !== notificationId));
    setSelectedNotifications(prev => prev.filter(id => id !== notificationId));
  };

  // Play notification sound
  const playNotificationSound = () => {
    try {
      const audio = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-correct-answer-tone-2870.mp3');
      audio.volume = 0.3;
      audio.play().catch(err => console.log('Audio play failed:', err));
    } catch (error) {
      console.error('Error playing sound:', error);
    }
  };

  // Show browser notification
  const showBrowserNotification = (notification) => {
    try {
      const category = notificationCategories[notification.type];
      const title = notification.title || `${notification.type.charAt(0).toUpperCase() + notification.type.slice(1)} Alert`;
      
      new Notification(title, {
        body: notification.message,
        icon: '/notification-icon.png', // Add your notification icon
        badge: '/badge-icon.png',
        tag: notification.id,
        renotify: true,
        silent: !soundEnabled,
        data: {
          notificationId: notification.id,
          url: window.location.href
        }
      });
    } catch (error) {
      console.error('Error showing browser notification:', error);
    }
  };

  // Request browser notification permission
  const requestNotificationPermission = () => {
    if (!('Notification' in window)) {
      alert('This browser does not support desktop notifications');
      return;
    }

    if (Notification.permission === 'default') {
      Notification.requestPermission().then(permission => {
        if (permission === 'granted') {
          alert('Notification permission granted!');
        }
      });
    } else if (Notification.permission === 'denied') {
      alert('Notification permission denied. Please enable in browser settings.');
    }
  };

  // Generate realistic mock data
  const generateMockNotifications = useMemo(() => {
    const cases = [
      { id: 'CR-2024-5678', title: 'State v. Johnson', client: 'Michael Johnson', importance: 'high' },
      { id: 'CV-2024-1234', title: 'Smith v. Corporation Inc', client: 'Sarah Smith', importance: 'medium' },
      { id: 'FA-2024-7890', title: 'Williams Divorce Case', client: 'Robert Williams', importance: 'high' },
      { id: 'PR-2024-3456', title: 'Estate of Davis', client: 'Emma Davis', importance: 'low' }
    ];

    const messages = {
      hearing: [
        'Hearing scheduled for tomorrow at 10:00 AM in Courtroom 3B',
        'Pre-trial conference moved to next week',
        'Motion hearing rescheduled by the court',
        'Final hearing date confirmed by judge'
      ],
      document: [
        'Document submission deadline approaching in 2 days',
        'New evidence filing required by EOD today',
        'Discovery documents need review and signature',
        'Appeal brief submission due next Monday'
      ],
      court: [
        'Judge has issued a new order in your case',
        'Court requires additional documentation',
        'New ruling published on motion filed',
        'Judicial notice issued by the court'
      ],
      client: [
        'Client sent urgent message regarding case strategy',
        'Client requested update on case progress',
        'New documents uploaded by client for review',
        'Client confirmed availability for meeting'
      ],
      billing: [
        'Invoice #INV-7890 is due for payment',
        'Retainer balance is running low',
        'Time entry needs approval for billing',
        'Payment received for invoice #INV-5678'
      ],
      motion: [
        'Opposing counsel filed new motion',
        'Motion to compel needs response',
        'Motion for summary judgment filed',
        'Motion hearing scheduled'
      ],
      system: [
        'System maintenance scheduled for tonight',
        'New feature update available',
        'Security alert: Review login activity',
        'Backup completed successfully'
      ]
    };

    const mockData = [];
    const now = new Date();

    // Generate 20 notifications
    for (let i = 1; i <= 20; i++) {
      const type = Object.keys(notificationCategories)[Math.floor(Math.random() * Object.keys(notificationCategories).length)];
      const caseData = cases[Math.floor(Math.random() * cases.length)];
      const hoursAgo = Math.floor(Math.random() * 72);
      const isRead = i > 7;
      const hasAction = Math.random() > 0.5;
      const isUrgent = Math.random() > 0.7;
      
      let aiPriority = notificationCategories[type].aiPriority;
      if (isUrgent) aiPriority = 'critical';
      
      const timestamp = new Date(now);
      timestamp.setHours(timestamp.getHours() - hoursAgo);

      mockData.push({
        id: `notif-${i}`,
        title: `${type.charAt(0).toUpperCase() + type.slice(1)} Alert`,
        message: messages[type][Math.floor(Math.random() * messages[type].length)],
        type: type,
        timestamp: timestamp.toISOString(),
        read: isRead,
        aiPriority: aiPriority,
        caseId: caseData.id,
        caseTitle: caseData.title,
        clientName: caseData.client,
        requiresAction: hasAction,
        actions: hasAction ? ['review', 'respond', 'schedule'] : [],
        isExpiring: type === 'document' && Math.random() > 0.7,
        snoozedUntil: null,
        archived: false,
        tags: type === 'hearing' ? ['court', 'calendar'] : type === 'document' ? ['deadline', 'filing'] : [type]
      });
    }

    return mockData.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
  }, [notificationCategories]);

  // Initialize with mock data
  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setNotifications(generateMockNotifications);
      setLoading(false);
    }, 500);
  }, [generateMockNotifications]);

  // Update stats
  useEffect(() => {
    const now = new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    const statsData = {
      total: notifications.length,
      unread: notifications.filter(n => !n.read).length,
      today: notifications.filter(n => new Date(n.timestamp) >= todayStart).length,
      highPriority: notifications.filter(n => n.aiPriority === 'high').length,
      critical: notifications.filter(n => n.aiPriority === 'critical').length,
      actionRequired: notifications.filter(n => n.requiresAction).length
    };

    setStats(statsData);

    // Generate AI insights
    if (aiInsightsEnabled && notifications.length > 0) {
      generateAiInsights(notifications);
    }
  }, [notifications, aiInsightsEnabled]);

  // Generate AI insights
  const generateAiInsights = (notifs) => {
    const insights = [];

    const todayHearings = notifs.filter(n => 
      n.type === 'hearing' && 
      new Date(n.timestamp).toDateString() === new Date().toDateString()
    );
    if (todayHearings.length > 1) {
      insights.push({
        type: 'warning',
        message: `You have ${todayHearings.length} hearings scheduled today`,
        action: 'review_calendar'
      });
    }

    const expiringDocs = notifs.filter(n => n.type === 'document' && n.isExpiring);
    if (expiringDocs.length > 0) {
      insights.push({
        type: 'critical',
        message: `${expiringDocs.length} document deadlines approaching`,
        action: 'prioritize_documents'
      });
    }

    const unreadHighPriority = notifs.filter(n => !n.read && (n.aiPriority === 'high' || n.aiPriority === 'critical'));
    if (unreadHighPriority.length > 3) {
      insights.push({
        type: 'info',
        message: `${unreadHighPriority.length} high priority notifications need attention`,
        action: 'review_high_priority'
      });
    }

    setAiAssistant(prev => ({ ...prev, insights }));
  };

  // Format time
  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  // Priority badge styling
  const getPriorityBadge = (priority) => {
    const styles = {
      critical: 'bg-red-100 text-red-800 border border-red-300',
      high: 'bg-amber-100 text-amber-800 border border-amber-300',
      medium: 'bg-blue-100 text-blue-800 border border-blue-300',
      low: 'bg-emerald-100 text-emerald-800 border border-emerald-300'
    };
    
    return (
      <span className={`px-3 py-1 text-xs font-semibold rounded-full ${styles[priority]}`}>
        {priority.toUpperCase()}
      </span>
    );
  };

  // Mark as read
  const markAsRead = (id) => {
    setNotifications(prev => 
      prev.map(notif => 
        notif.id === id ? { ...notif, read: true } : notif
      )
    );
    
    // Emit to server if socket is connected
    if (socketRef.current && socketConnected) {
      socketRef.current.emit('mark_as_read', { notificationId: id });
    }
  };

  const markAllAsRead = () => {
    setNotifications(prev => 
      prev.map(notif => ({ ...notif, read: true }))
    );
    
    // Emit to server if socket is connected
    if (socketRef.current && socketConnected) {
      socketRef.current.emit('mark_all_as_read', { userId: 'lawyer-123' });
    }
  };

  // Delete notification
  const deleteNotification = (id) => {
    setNotifications(prev => prev.filter(notif => notif.id !== id));
    setSelectedNotifications(prev => prev.filter(selectedId => selectedId !== id));
    
    // Emit to server if socket is connected
    if (socketRef.current && socketConnected) {
      socketRef.current.emit('delete_notification', { notificationId: id });
    }
  };

  const deleteSelected = () => {
    const toDelete = [...selectedNotifications];
    setNotifications(prev => prev.filter(notif => !selectedNotifications.includes(notif.id)));
    setSelectedNotifications([]);
    
    // Emit to server if socket is connected
    if (socketRef.current && socketConnected) {
      socketRef.current.emit('delete_notifications', { notificationIds: toDelete });
    }
  };

  // Toggle selection
  const toggleSelect = (id) => {
    setSelectedNotifications(prev => 
      prev.includes(id) 
        ? prev.filter(selectedId => selectedId !== id)
        : [...prev, id]
    );
  };

  // Filter notifications
  const filteredNotifications = useMemo(() => {
    let filtered = notifications;

    if (filter === 'unread') filtered = filtered.filter(n => !n.read);
    if (filter === 'read') filtered = filtered.filter(n => n.read);
    if (filter === 'critical') filtered = filtered.filter(n => n.aiPriority === 'critical');
    if (filter === 'action') filtered = filtered.filter(n => n.requiresAction);
    if (filter === 'expiring') filtered = filtered.filter(n => n.isExpiring);

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(n => 
        n.message.toLowerCase().includes(query) ||
        n.caseId?.toLowerCase().includes(query) ||
        n.clientName?.toLowerCase().includes(query) ||
        n.type.toLowerCase().includes(query)
      );
    }

    return filtered;
  }, [notifications, filter, searchQuery]);

  // Simulate new notification (for testing without backend)
  const simulateNewNotification = () => {
    const types = Object.keys(notificationCategories);
    const type = types[Math.floor(Math.random() * types.length)];
    const cases = [
      { id: 'CR-2024-5678', title: 'State v. Johnson', client: 'Michael Johnson' },
      { id: 'CV-2024-1234', title: 'Smith v. Corporation Inc', client: 'Sarah Smith' },
      { id: 'FA-2024-7890', title: 'Williams Divorce Case', client: 'Robert Williams' },
      { id: 'PR-2024-3456', title: 'Estate of Davis', client: 'Emma Davis' }
    ];
    const caseData = cases[Math.floor(Math.random() * cases.length)];
    
    const newNotif = {
      id: `simulated-${Date.now()}`,
      title: `New ${type} Alert`,
      message: 'Simulated real-time notification received',
      type: type,
      timestamp: new Date().toISOString(),
      read: false,
      aiPriority: type === 'court' ? 'critical' : 'high',
      caseId: caseData.id,
      caseTitle: caseData.title,
      clientName: caseData.client,
      requiresAction: true,
      isExpiring: false,
      source: 'simulation'
    };

    // If socket is connected, emit to server
    if (socketRef.current && socketConnected) {
      socketRef.current.emit('new_notification', newNotif);
    } else {
      // Fallback to local simulation
      handleNewNotification(newNotif);
    }
  };

  // Test real-time connection
  const testRealtimeConnection = () => {
    if (socketRef.current && socketConnected) {
      socketRef.current.emit('ping', { message: 'Testing connection' });
      alert('Connection test sent to server');
    } else {
      alert('Socket not connected. Please check connection.');
    }
  };

  // Loading skeleton
  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="h-8 bg-slate-200 rounded-lg w-64 mb-4"></div>
          <div className="h-4 bg-slate-200 rounded w-96 mb-8"></div>
          
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-8">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-24 bg-white rounded-xl shadow-sm"></div>
            ))}
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            <div className="lg:col-span-1 space-y-4">
              <div className="h-12 bg-white rounded-xl"></div>
              <div className="h-64 bg-white rounded-xl"></div>
            </div>
            <div className="lg:col-span-3">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="h-32 bg-white rounded-xl mb-4"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-3xl font-bold text-slate-900">
                  Smart Notifications
                </h1>
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 text-sm font-semibold rounded-lg border border-blue-300">
                    {stats.unread} Unread
                  </span>
                  {aiInsightsEnabled && (
                    <span className="px-3 py-1 bg-emerald-100 text-emerald-700 text-sm font-semibold rounded-lg border border-emerald-300 flex items-center gap-1">
                      <Sparkles className="w-3 h-3" />
                      AI Active
                    </span>
                  )}
                  <span className={`px-3 py-1 text-sm font-semibold rounded-lg border flex items-center gap-1 ${
                    socketConnected 
                      ? 'bg-green-100 text-green-700 border-green-300' 
                      : 'bg-red-100 text-red-700 border-red-300'
                  }`}>
                    {socketConnected ? (
                      <>
                        <Wifi className="w-3 h-3" />
                        Real-time
                      </>
                    ) : (
                      <>
                        <WifiOff className="w-3 h-3" />
                        Offline
                      </>
                    )}
                  </span>
                </div>
              </div>
              <p className="text-slate-600">
                Intelligent notification system with real-time updates and AI insights
              </p>
            </div>
            
            <div className="flex items-center gap-3 mt-4 md:mt-0">
              {/* Connection Status */}
              <button
                onClick={() => setRealTimeEnabled(!realTimeEnabled)}
                className={`p-3 rounded-lg ${realTimeEnabled ? (socketConnected ? 'bg-green-500 text-white' : 'bg-amber-500 text-white') : 'bg-white text-slate-600 border border-slate-300'}`}
                title={realTimeEnabled ? (socketConnected ? 'Real-time On' : 'Connecting...') : 'Real-time Off'}
              >
                {realTimeEnabled ? <Radio className="w-5 h-5" /> : <WifiOff className="w-5 h-5" />}
              </button>
              
              <button
                onClick={() => setSoundEnabled(!soundEnabled)}
                className={`p-3 rounded-lg ${soundEnabled ? 'bg-blue-500 text-white' : 'bg-white text-slate-600 border border-slate-300'}`}
                title={soundEnabled ? 'Sound On' : 'Sound Off'}
              >
                {soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
              </button>
              
              <button
                onClick={() => setAiInsightsEnabled(!aiInsightsEnabled)}
                className={`p-3 rounded-lg ${aiInsightsEnabled ? 'bg-purple-500 text-white' : 'bg-white text-slate-600 border border-slate-300'}`}
                title={aiInsightsEnabled ? 'AI Insights On' : 'AI Insights Off'}
              >
                <Zap className="w-5 h-5" />
              </button>
              
              <button
                onClick={simulateNewNotification}
                className="p-3 rounded-lg bg-emerald-500 text-white"
                title="Simulate New Notification"
              >
                <Bell className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Connection Status Banner */}
          <div className="mb-6">
            <div className={`rounded-xl border p-4 ${
              socketConnected 
                ? 'bg-green-50 border-green-300' 
                : realTimeEnabled 
                  ? 'bg-amber-50 border-amber-300' 
                  : 'bg-slate-100 border-slate-300'
            }`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${
                    socketConnected 
                      ? 'bg-green-500' 
                      : realTimeEnabled 
                        ? 'bg-amber-500' 
                        : 'bg-slate-500'
                  }`}>
                    {socketConnected ? (
                      <Wifi className="w-5 h-5 text-white" />
                    ) : realTimeEnabled ? (
                      <WifiOff className="w-5 h-5 text-white" />
                    ) : (
                      <WifiOff className="w-5 h-5 text-white" />
                    )}
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-800">
                      {socketConnected 
                        ? 'Real-time Connected' 
                        : realTimeEnabled 
                          ? 'Connecting to server...' 
                          : 'Real-time Disabled'
                      }
                    </h3>
                    <p className="text-sm text-slate-600">
                      {socketConnected 
                        ? 'Receiving live notifications' 
                        : realTimeEnabled 
                          ? 'Attempting to connect to notification server' 
                          : 'Enable real-time for live updates'
                      }
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {!socketConnected && realTimeEnabled && (
                    <button
                      onClick={() => window.location.reload()}
                      className="px-4 py-2 bg-blue-100 text-blue-700 text-sm font-medium rounded-lg border border-blue-300 hover:bg-blue-200"
                    >
                      Retry Connection
                    </button>
                  )}
                  {('Notification' in window) && Notification.permission === 'default' && (
                    <button
                      onClick={requestNotificationPermission}
                      className="px-4 py-2 bg-violet-100 text-violet-700 text-sm font-medium rounded-lg border border-violet-300 hover:bg-violet-200"
                    >
                      Enable Browser Notifications
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-6">
            {[
              { label: 'Total', value: stats.total, icon: Layers, color: 'text-slate-700', bg: 'bg-slate-100', border: 'border-slate-300' },
              { label: 'Unread', value: stats.unread, icon: Bell, color: 'text-blue-700', bg: 'bg-blue-100', border: 'border-blue-300' },
              { label: 'Today', value: stats.today, icon: Clock, color: 'text-emerald-700', bg: 'bg-emerald-100', border: 'border-emerald-300' },
              { label: 'Critical', value: stats.critical, icon: AlertCircle, color: 'text-red-700', bg: 'bg-red-100', border: 'border-red-300' },
              { label: 'High Priority', value: stats.highPriority, icon: AlertTriangle, color: 'text-amber-700', bg: 'bg-amber-100', border: 'border-amber-300' },
              { label: 'Action Required', value: stats.actionRequired, icon: FileText, color: 'text-violet-700', bg: 'bg-violet-100', border: 'border-violet-300' }
            ].map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div 
                  key={index} 
                  className={`bg-white rounded-xl border ${stat.border} p-4`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-slate-600 font-medium">{stat.label}</p>
                      <p className={`text-2xl font-bold ${stat.color} mt-1`}>
                        {stat.value}
                      </p>
                    </div>
                    <div className={`p-3 rounded-lg ${stat.bg}`}>
                      <Icon className={`w-6 h-6 ${stat.color}`} />
                    </div>
                  </div>
                  <div className="mt-3 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full ${stat.bg}`}
                      style={{ width: `${Math.min((stat.value / Math.max(stats.total, 1)) * 100, 100)}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* AI Insights Banner */}
        {aiInsightsEnabled && aiAssistant.insights.length > 0 && (
          <div className="mb-6">
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-500 rounded-lg">
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-800">AI Insights</h3>
                    <p className="text-sm text-slate-600">Smart suggestions based on your notifications</p>
                  </div>
                </div>
                <button 
                  onClick={() => setAiAssistant(prev => ({ ...prev, insights: [] }))}
                  className="text-slate-500 hover:text-slate-700"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {aiAssistant.insights.map((insight, index) => (
                  <div 
                    key={index}
                    className={`p-4 rounded-xl border ${
                      insight.type === 'critical' 
                        ? 'bg-red-50 border-red-300' 
                        : insight.type === 'warning'
                        ? 'bg-amber-50 border-amber-300'
                        : 'bg-blue-50 border-blue-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <AlertCircle className={`w-5 h-5 ${
                        insight.type === 'critical' ? 'text-red-600' :
                        insight.type === 'warning' ? 'text-amber-600' :
                        'text-blue-600'
                      }`} />
                      <div>
                        <p className="font-medium text-slate-800">{insight.message}</p>
                        <button className="text-sm mt-1 text-blue-600 hover:text-blue-800 font-medium">
                          Take action →
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Left Sidebar - Filters */}
          <div className="lg:col-span-1 space-y-6">
            {/* Search */}
            <div className="bg-white rounded-xl border border-slate-300 p-6">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-500" />
                <input
                  type="text"
                  placeholder="Search notifications..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-xl border border-slate-300 p-6">
              <h3 className="font-semibold text-slate-800 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button
                  onClick={markAllAsRead}
                  disabled={stats.unread === 0}
                  className={`w-full flex items-center justify-center gap-2 p-3 rounded-lg ${
                    stats.unread === 0
                      ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                      : 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200 border border-emerald-300'
                  }`}
                >
                  <Check className="w-5 h-5" />
                  <span className="font-medium">Mark All as Read</span>
                </button>
                
                <button
                  onClick={deleteSelected}
                  disabled={selectedNotifications.length === 0}
                  className={`w-full flex items-center justify-center gap-2 p-3 rounded-lg ${
                    selectedNotifications.length === 0
                      ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                      : 'bg-red-100 text-red-700 hover:bg-red-200 border border-red-300'
                  }`}
                >
                  <Trash2 className="w-5 h-5" />
                  <span className="font-medium">Delete Selected ({selectedNotifications.length})</span>
                </button>
                
                <button
                  onClick={testRealtimeConnection}
                  disabled={!realTimeEnabled}
                  className={`w-full flex items-center justify-center gap-2 p-3 rounded-lg ${
                    !realTimeEnabled
                      ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                      : socketConnected
                        ? 'bg-green-100 text-green-700 hover:bg-green-200 border border-green-300'
                        : 'bg-amber-100 text-amber-700 hover:bg-amber-200 border border-amber-300'
                  }`}
                >
                  <Radio className="w-5 h-5" />
                  <span className="font-medium">Test Connection</span>
                </button>
                
                {('Notification' in window) && Notification.permission === 'default' && (
                  <button
                    onClick={requestNotificationPermission}
                    className="w-full flex items-center justify-center gap-2 p-3 bg-violet-100 text-violet-700 hover:bg-violet-200 border border-violet-300 rounded-lg"
                  >
                    <Bell className="w-5 h-5" />
                    <span className="font-medium">Enable Browser Notifications</span>
                  </button>
                )}
              </div>
            </div>

            {/* Filters */}
            <div className="bg-white rounded-xl border border-slate-300 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-slate-800">Filters</h3>
                <Filter className="w-5 h-5 text-slate-500" />
              </div>
              
              <div className="space-y-2">
                {[
                  { key: 'all', label: 'All Notifications', count: stats.total },
                  { key: 'unread', label: 'Unread Only', count: stats.unread },
                  { key: 'critical', label: 'Critical Priority', count: stats.critical },
                  { key: 'action', label: 'Action Required', count: stats.actionRequired },
                  { key: 'expiring', label: 'Expiring Soon', count: notifications.filter(n => n.isExpiring).length }
                ].map(({ key, label, count }) => (
                  <button
                    key={key}
                    onClick={() => setFilter(key)}
                    className={`w-full flex items-center justify-between p-3 rounded-lg ${
                      filter === key
                        ? 'bg-blue-100 text-blue-700 border border-blue-300'
                        : 'bg-white text-slate-700 hover:bg-slate-50 border border-transparent'
                    }`}
                  >
                    <span className="font-medium">{label}</span>
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      filter === key ? 'bg-blue-200 text-blue-800' : 'bg-slate-200 text-slate-700'
                    }`}>
                      {count}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Categories */}
            <div className="bg-white rounded-xl border border-slate-300 p-6">
              <h3 className="font-semibold text-slate-800 mb-4">Categories</h3>
              <div className="space-y-3">
                {Object.entries(notificationCategories).map(([key, category]) => {
                  const Icon = category.icon;
                  const count = notifications.filter(n => n.type === key).length;
                  return (
                    <div
                      key={key}
                      className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 border border-transparent"
                    >
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${category.bgColor}`}>
                          <Icon className={`w-4 h-4 ${category.color}`} />
                        </div>
                        <span className="text-sm font-medium text-slate-700">{category.label}</span>
                      </div>
                      <span className={`text-sm font-bold ${category.color}`}>
                        {count}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Content - Notifications List */}
          <div className="lg:col-span-3">
            {/* List Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <h2 className="text-xl font-bold text-slate-800">
                  {filter === 'all' ? 'All Notifications' : 
                   filter === 'unread' ? 'Unread Notifications' :
                   filter === 'critical' ? 'Critical Priority' :
                   filter === 'action' ? 'Action Required' :
                   'Expiring Soon'} ({filteredNotifications.length})
                </h2>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 rounded-lg ${viewMode === 'list' ? 'bg-blue-100 text-blue-600' : 'text-slate-500 hover:text-slate-700'}`}
                  >
                    <Layers className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setViewMode('compact')}
                    className={`p-2 rounded-lg ${viewMode === 'compact' ? 'bg-blue-100 text-blue-600' : 'text-slate-500 hover:text-slate-700'}`}
                  >
                    <Eye className="w-5 h-5" />
                  </button>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 bg-white border border-slate-300 rounded-lg px-3 py-2">
                  <input
                    type="checkbox"
                    id="autoRead"
                    checked={autoMarkAsRead}
                    onChange={(e) => setAutoMarkAsRead(e.target.checked)}
                    className="rounded text-blue-600 focus:ring-blue-500"
                  />
                  <label htmlFor="autoRead" className="text-sm text-slate-700">
                    Auto-mark as read
                  </label>
                </div>
                
                <div className={`px-3 py-2 rounded-lg text-sm font-medium ${socketConnected ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-700'}`}>
                  {socketConnected ? 'Live' : 'Offline'}
                </div>
              </div>
            </div>

            {/* Notifications List */}
            {filteredNotifications.length === 0 ? (
              <div className="bg-white rounded-xl border border-slate-300 p-12 text-center">
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-blue-100 flex items-center justify-center">
                  <Bell className="w-10 h-10 text-blue-500" />
                </div>
                <h3 className="text-xl font-semibold text-slate-800 mb-2">No notifications found</h3>
                <p className="text-slate-600 mb-6">
                  {searchQuery 
                    ? 'No notifications match your search. Try different keywords.' 
                    : filter === 'all' 
                      ? 'All caught up! No notifications at the moment.' 
                      : `No ${filter} notifications.`}
                </p>
                {(searchQuery || filter !== 'all') && (
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setFilter('all');
                    }}
                    className="px-6 py-3 bg-blue-500 text-white font-medium rounded-lg hover:bg-blue-600"
                  >
                    View All Notifications
                  </button>
                )}
              </div>
            ) : (
              <div className="space-y-4">
                {filteredNotifications.map((notification) => {
                  const category = notificationCategories[notification.type];
                  const Icon = category?.icon || Bell;
                  const isExpanded = expandedNotification === notification.id;
                  const isSelected = selectedNotifications.includes(notification.id);

                  return (
                    <div
                      key={notification.id}
                      className={`bg-white rounded-xl border ${
                        isSelected ? 'border-blue-400 ring-2 ring-blue-200 bg-blue-50' :
                        !notification.read ? `${category.borderColor} ${category.bgColor}` :
                        'border-slate-300'
                      } ${notification.isExpiring ? 'border-red-400 bg-red-50' : ''}`}
                    >
                      <div className="p-6">
                        <div className="flex items-start gap-4">
                          {/* Checkbox */}
                          <div className="pt-1">
                            <input
                              type="checkbox"
                              checked={isSelected}
                              onChange={() => toggleSelect(notification.id)}
                              className="rounded text-blue-600 focus:ring-blue-500 border-slate-400"
                            />
                          </div>

                          {/* Icon */}
                          <div className={`p-3 rounded-lg ${category.bgColor} flex-shrink-0`}>
                            <Icon className={`w-6 h-6 ${category.color}`} />
                          </div>

                          {/* Content */}
                          <div className="flex-1 min-w-0">
                            {/* Header */}
                            <div className="flex items-start justify-between mb-3">
                              <div className="flex items-center gap-3 flex-wrap">
                                <h3 className={`font-semibold ${!notification.read ? 'text-slate-900' : 'text-slate-800'}`}>
                                  {notification.title}
                                </h3>
                                {getPriorityBadge(notification.aiPriority)}
                                {!notification.read && (
                                  <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                                )}
                                {notification.requiresAction && (
                                  <span className="px-2 py-1 bg-amber-100 text-amber-800 text-xs font-medium rounded-lg border border-amber-300">
                                    Action Required
                                  </span>
                                )}
                                {notification.isExpiring && (
                                  <span className="px-2 py-1 bg-red-100 text-red-800 text-xs font-medium rounded-lg border border-red-300">
                                    Expiring Soon
                                  </span>
                                )}
                                {notification.source === 'real-time' && (
                                  <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-lg border border-green-300 flex items-center gap-1">
                                    <Radio className="w-3 h-3" />
                                    Live
                                  </span>
                                )}
                              </div>

                              <div className="flex items-center gap-2">
                                <span className="text-sm text-slate-600 whitespace-nowrap">
                                  {formatTime(notification.timestamp)}
                                </span>
                                <button
                                  onClick={() => setExpandedNotification(isExpanded ? null : notification.id)}
                                  className="p-1 hover:bg-slate-200 rounded-lg text-slate-500 hover:text-slate-700"
                                >
                                  {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                                </button>
                              </div>
                            </div>

                            {/* Message */}
                            <p className={`mb-4 ${!notification.read ? 'text-slate-800' : 'text-slate-700'}`}>
                              {notification.message}
                            </p>

                            {/* Meta Information */}
                            <div className="flex flex-wrap items-center gap-4 text-sm">
                              {notification.caseId && (
                                <div className="flex items-center gap-2">
                                  <FileText className="w-4 h-4 text-slate-500" />
                                  <span className="font-medium text-slate-800">{notification.caseId}</span>
                                  {notification.caseTitle && (
                                    <span className="text-slate-600">• {notification.caseTitle}</span>
                                  )}
                                </div>
                              )}
                              
                              {notification.clientName && (
                                <div className="flex items-center gap-2">
                                  <User className="w-4 h-4 text-slate-500" />
                                  <span className="text-slate-700">{notification.clientName}</span>
                                </div>
                              )}

                              <div className="flex items-center gap-2">
                                <Clock className="w-4 h-4 text-slate-500" />
                                <span className="text-slate-600">{formatTime(notification.timestamp)}</span>
                              </div>
                            </div>

                            {/* Expanded Content */}
                            {isExpanded && (
                              <div className="mt-6 pt-6 border-t border-slate-300">
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                  <div className="md:col-span-2">
                                    <h4 className="font-medium text-slate-800 mb-3">Details</h4>
                                    <div className="bg-slate-100 rounded-lg p-4">
                                      <p className="text-slate-800">
                                        This notification requires your attention. Please review the details and take appropriate action.
                                      </p>
                                      {notification.source && (
                                        <p className="text-sm text-slate-600 mt-2">
                                          Source: {notification.source}
                                        </p>
                                      )}
                                    </div>
                                    
                                    {notification.actions && notification.actions.length > 0 && (
                                      <div className="mt-4">
                                        <h4 className="font-medium text-slate-800 mb-3">Suggested Actions</h4>
                                        <div className="flex flex-wrap gap-2">
                                          {notification.actions.map((action, idx) => (
                                            <button
                                              key={idx}
                                              className="px-4 py-2 bg-blue-100 text-blue-800 text-sm font-medium rounded-lg border border-blue-300 hover:bg-blue-200"
                                            >
                                              {action.charAt(0).toUpperCase() + action.slice(1)}
                                            </button>
                                          ))}
                                        </div>
                                      </div>
                                    )}
                                  </div>
                                  
                                  <div>
                                    <h4 className="font-medium text-slate-800 mb-3">Quick Actions</h4>
                                    <div className="space-y-2">
                                      {!notification.read && (
                                        <button
                                          onClick={() => markAsRead(notification.id)}
                                          className="w-full flex items-center justify-center gap-2 p-3 bg-emerald-100 text-emerald-800 rounded-lg border border-emerald-300 hover:bg-emerald-200"
                                        >
                                          <Check className="w-4 h-4" />
                                          <span>Mark as Read</span>
                                        </button>
                                      )}
                                      
                                      <button
                                        onClick={() => deleteNotification(notification.id)}
                                        className="w-full flex items-center justify-center gap-2 p-3 bg-red-100 text-red-800 rounded-lg border border-red-300 hover:bg-red-200"
                                      >
                                        <Trash2 className="w-4 h-4" />
                                        <span>Delete</span>
                                      </button>
                                      
                                      <button
                                        className="w-full flex items-center justify-center gap-2 p-3 bg-slate-100 text-slate-800 rounded-lg border border-slate-300 hover:bg-slate-200"
                                      >
                                        <ExternalLink className="w-4 h-4" />
                                        <span>View Case Details</span>
                                      </button>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Quick Action Buttons */}
                        <div className="flex items-center justify-end gap-3 mt-6 pt-6 border-t border-slate-300">
                          <button
                            onClick={() => markAsRead(notification.id)}
                            className="flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:text-slate-900 hover:bg-slate-200 rounded-lg"
                          >
                            <Check className="w-4 h-4" />
                            Mark Read
                          </button>
                          
                          <button
                            className="flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:text-slate-900 hover:bg-slate-200 rounded-lg"
                          >
                            <Clock className="w-4 h-4" />
                            Snooze
                          </button>
                          
                          <button
                            onClick={() => deleteNotification(notification.id)}
                            className="flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:text-red-800 hover:bg-red-100 rounded-lg"
                          >
                            <Trash2 className="w-4 h-4" />
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Load More */}
            {filteredNotifications.length > 0 && (
              <div className="mt-8 text-center">
                <button
                  onClick={simulateNewNotification}
                  className="px-8 py-3 bg-blue-500 text-white font-medium rounded-lg hover:bg-blue-600"
                >
                  Simulate Real-time Notification
                </button>
                <p className="text-sm text-slate-600 mt-3">
                  Showing {Math.min(filteredNotifications.length, 20)} of {notifications.length} notifications
                  {socketConnected && ' • Real-time updates active'}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Notifications;