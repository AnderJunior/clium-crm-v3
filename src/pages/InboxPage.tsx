import { MainLayout } from '@/components/layout/MainLayout';
import { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, MoreVertical, Send, Paperclip, Smile, Phone, Video, PanelRightClose, PanelRightOpen } from 'lucide-react';
import { cn } from '@/lib/utils';
import { conversations, Conversation, Message } from '@/data/mockData';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ConversationAIAnalysis } from '@/components/inbox/ConversationAIAnalysis';
import { useSidebar } from '@/contexts/SidebarContext';
import { toast } from 'sonner';

function formatTime(date: Date) {
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const hours = diff / (1000 * 60 * 60);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  
  // Less than 24 hours - show time
  if (hours < 24) {
    return date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  }
  // More than 24 hours - show date
  if (days === 1) {
    return 'Ontem';
  }
  if (days < 7) {
    return date.toLocaleDateString('pt-BR', { weekday: 'short' });
  }
  return date.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });
}

function formatMessagePreview(message: Message): string {
  const maxLength = 35;
  const content = message.content;
  if (content.length <= maxLength) return content;
  return content.substring(0, maxLength) + '...';
}

function ConversationItem({ conversation, isActive, onClick }: { conversation: Conversation; isActive: boolean; onClick: () => void }) {
  const lastMsg = conversation.lastMessage;
  
  return (
    <div
      onClick={onClick}
      className={cn(
        'flex items-start gap-3 p-4 cursor-pointer transition-all border-b border-border hover:bg-secondary/50',
        isActive && 'bg-primary/5 border-l-4 border-l-primary'
      )}
    >
      <div className="relative flex-shrink-0">
        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
          <span className="text-sm font-semibold text-primary">{conversation.contact.avatar}</span>
        </div>
        {conversation.unreadCount > 0 && (
          <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-primary flex items-center justify-center">
            <span className="text-[10px] font-bold text-primary-foreground">{conversation.unreadCount}</span>
          </div>
        )}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <h4 className={cn(
            'font-medium text-foreground truncate', 
            conversation.unreadCount > 0 && 'font-semibold'
          )}>
            {conversation.contact.name}
          </h4>
          <span className="text-xs text-muted-foreground flex-shrink-0 whitespace-nowrap">
            {formatTime(lastMsg.timestamp)}
          </span>
        </div>
        {conversation.contact.company && (
          <p className="text-xs text-muted-foreground truncate">{conversation.contact.company}</p>
        )}
        <div className="flex items-center gap-1 mt-1">
          <p className={cn(
            'text-sm truncate flex-1',
            conversation.unreadCount > 0 ? 'text-foreground font-medium' : 'text-muted-foreground'
          )}>
            {lastMsg.sender === 'user' && <span className="text-muted-foreground">Você: </span>}
            {lastMsg.sender === 'ai' && <span className="text-primary">IA: </span>}
            {formatMessagePreview(lastMsg)}
          </p>
        </div>
      </div>
    </div>
  );
}

function MessageBubble({ message }: { message: Message }) {
  const isUser = message.sender === 'user';
  const isAI = message.sender === 'ai';
  
  return (
    <div className={cn(
      'flex mb-4 animate-fade-in',
      isUser ? 'justify-end' : 'justify-start'
    )}>
      <div className={cn(
        'max-w-[70%] rounded-2xl px-4 py-3',
        isUser && 'bg-primary text-primary-foreground rounded-br-md',
        !isUser && !isAI && 'bg-card border border-border rounded-bl-md',
        isAI && 'bg-primary/10 border border-primary/20 rounded-bl-md'
      )}>
        {isAI && (
          <div className="flex items-center gap-1.5 mb-1.5">
            <span className="text-xs font-medium text-primary">🤖 Clium IA</span>
          </div>
        )}
        <p className={cn(
          'text-sm',
          isAI && 'text-foreground italic'
        )}>{message.content}</p>
        <div className={cn(
          'flex items-center justify-end gap-1 mt-1',
          isUser ? 'text-primary-foreground/70' : 'text-muted-foreground'
        )}>
          <span className="text-[10px]">
            {message.timestamp.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function InboxPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const conversationIdFromUrl = searchParams.get('conversation');
  
  const [conversationsList, setConversationsList] = useState<Conversation[]>(conversations);
  const [selectedConversationId, setSelectedConversationId] = useState<string>(
    conversationIdFromUrl || conversations[0].id
  );
  const [searchTerm, setSearchTerm] = useState('');
  const [newMessage, setNewMessage] = useState('');
  const [showContactPanel, setShowContactPanel] = useState(true);
  const { collapsed: sidebarCollapsed } = useSidebar();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Scroll to bottom when conversation changes or new message is sent
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Get the selected conversation
  const selectedConversation = conversationsList.find(c => c.id === selectedConversationId) || conversationsList[0];

  useEffect(() => {
    scrollToBottom();
  }, [selectedConversationId, selectedConversation?.messages.length]);

  // Sync with URL parameter changes
  useEffect(() => {
    if (conversationIdFromUrl) {
      const conversationExists = conversationsList.some(c => c.id === conversationIdFromUrl);
      if (conversationExists) {
        setSelectedConversationId(conversationIdFromUrl);
        // Show toast when navigating from deep link
        const conv = conversationsList.find(c => c.id === conversationIdFromUrl);
        if (conv) {
          toast.info(`Conversa com ${conv.contact.name}`, {
            description: conv.contact.company || conv.contact.email,
            duration: 3000,
          });
        }
      }
    }
  }, [conversationIdFromUrl, conversationsList]);

  // Update URL when selecting a conversation
  const handleSelectConversation = (id: string) => {
    setSelectedConversationId(id);
    setSearchParams({ conversation: id });
  };


  const filteredConversations = conversationsList.filter(conv =>
    conv.contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    conv.contact.company?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;
    
    const newMsg: Message = {
      id: `msg-${Date.now()}`,
      contactId: selectedConversation.contactId,
      content: newMessage,
      sender: 'user',
      senderName: 'Você',
      timestamp: new Date(),
      read: true,
    };

    setConversationsList(prev => prev.map(conv => {
      if (conv.id === selectedConversationId) {
        return {
          ...conv,
          messages: [...conv.messages, newMsg],
          lastMessage: newMsg,
        };
      }
      return conv;
    }));
    
    setNewMessage('');
  };

  // Calculate conversation list width based on sidebar and contact panel state
  const getConversationListWidth = () => {
    if (sidebarCollapsed) {
      return showContactPanel ? 'w-[420px]' : 'w-[500px]';
    }
    return showContactPanel ? 'w-96' : 'w-[450px]';
  };

  return (
    <MainLayout>
      <div className="flex h-screen">
        {/* Conversation List */}
        <div className={cn(
          "border-r border-border flex flex-col bg-card transition-all duration-300",
          getConversationListWidth()
        )}>
          <div className="p-4 border-b border-border">
            <h2 className="text-lg font-semibold text-foreground mb-3">Inbox</h2>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Buscar conversas..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9"
              />
            </div>
          </div>
          
          <ScrollArea className="flex-1">
            {filteredConversations.map((conv) => (
              <ConversationItem
                key={conv.id}
                conversation={conv}
                isActive={selectedConversationId === conv.id}
                onClick={() => handleSelectConversation(conv.id)}
              />
            ))}
          </ScrollArea>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col bg-background">
          {/* Chat Header */}
          <div className="h-16 border-b border-border flex items-center justify-between px-6 bg-card">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-sm font-semibold text-primary">{selectedConversation.contact.avatar}</span>
              </div>
              <div>
                <h3 className="font-semibold text-foreground">{selectedConversation.contact.name}</h3>
                <p className="text-xs text-muted-foreground">
                  {selectedConversation.contact.company || selectedConversation.contact.email}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon">
                <Phone className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="icon">
                <Video className="w-4 h-4" />
              </Button>
              <Button 
                variant="ghost" 
                size="icon"
                onClick={() => setShowContactPanel(!showContactPanel)}
                title={showContactPanel ? "Fechar painel de contato" : "Abrir painel de contato"}
              >
                {showContactPanel ? <PanelRightClose className="w-4 h-4" /> : <PanelRightOpen className="w-4 h-4" />}
              </Button>
              <Button variant="ghost" size="icon">
                <MoreVertical className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Messages */}
          <ScrollArea className="flex-1 p-6">
            <div className={cn(
              "mx-auto transition-all duration-300",
              showContactPanel ? "max-w-3xl" : "max-w-4xl"
            )}>
              {/* Date separator */}
              <div className="flex items-center justify-center mb-6">
                <span className="text-xs text-muted-foreground bg-secondary px-3 py-1 rounded-full">
                  {selectedConversation.messages[0]?.timestamp.toLocaleDateString('pt-BR', { 
                    weekday: 'long', day: 'numeric', month: 'long' 
                  })}
                </span>
              </div>
              
              {selectedConversation.messages.map((message) => (
                <MessageBubble key={message.id} message={message} />
              ))}
              <div ref={messagesEndRef} />
            </div>
          </ScrollArea>

          {/* AI Analysis */}
          <ConversationAIAnalysis conversation={selectedConversation} />

          {/* Message Input */}
          <div className="p-4 border-t border-border bg-card">
            <div className={cn(
              "mx-auto flex items-center gap-3 transition-all duration-300",
              showContactPanel ? "max-w-3xl" : "max-w-4xl"
            )}>
              <Button variant="ghost" size="icon">
                <Paperclip className="w-5 h-5" />
              </Button>
              <div className="flex-1 relative">
                <Input
                  placeholder="Digite sua mensagem..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                  className="pr-10"
                />
                <Button variant="ghost" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2">
                  <Smile className="w-4 h-4" />
                </Button>
              </div>
              <Button onClick={handleSendMessage} className="px-6">
                <Send className="w-4 h-4 mr-2" />
                Enviar
              </Button>
            </div>
          </div>
        </div>

        {/* Contact Info Sidebar - Collapsible */}
        <div className={cn(
          "border-l border-border bg-card p-6 transition-all duration-300 overflow-hidden",
          showContactPanel ? "w-80 opacity-100" : "w-0 p-0 opacity-0"
        )}>
          <div className="text-center mb-6">
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
              <span className="text-2xl font-bold text-primary">{selectedConversation.contact.avatar}</span>
            </div>
            <h3 className="font-semibold text-foreground">{selectedConversation.contact.name}</h3>
            <p className="text-sm text-muted-foreground">{selectedConversation.contact.company}</p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-xs text-muted-foreground uppercase tracking-wide">Email</label>
              <p className="text-sm text-foreground">{selectedConversation.contact.email}</p>
            </div>
            <div>
              <label className="text-xs text-muted-foreground uppercase tracking-wide">Telefone</label>
              <p className="text-sm text-foreground">{selectedConversation.contact.phone}</p>
            </div>
            <div>
              <label className="text-xs text-muted-foreground uppercase tracking-wide">Etapa</label>
              <div className="mt-1">
                <span className={cn(
                  'px-2 py-1 rounded-full text-xs font-medium',
                  selectedConversation.contact.stage === 'opportunity' && 'bg-primary/10 text-primary',
                  selectedConversation.contact.stage === 'qualified' && 'bg-primary/10 text-primary',
                  selectedConversation.contact.stage === 'engaged' && 'bg-accent/10 text-accent',
                  selectedConversation.contact.stage === 'lead' && 'bg-muted text-muted-foreground',
                  selectedConversation.contact.stage === 'won' && 'bg-success/10 text-success',
                )}>
                  {selectedConversation.contact.stage === 'opportunity' && 'Oportunidade'}
                  {selectedConversation.contact.stage === 'qualified' && 'Qualificado'}
                  {selectedConversation.contact.stage === 'engaged' && 'Engajado'}
                  {selectedConversation.contact.stage === 'lead' && 'Lead'}
                  {selectedConversation.contact.stage === 'won' && 'Ganho'}
                </span>
              </div>
            </div>
            {selectedConversation.contact.value && (
              <div>
                <label className="text-xs text-muted-foreground uppercase tracking-wide">Valor</label>
                <p className="text-lg font-bold text-success">
                  R$ {selectedConversation.contact.value.toLocaleString('pt-BR')}
                </p>
              </div>
            )}
            <div>
              <label className="text-xs text-muted-foreground uppercase tracking-wide">Tags</label>
              <div className="flex flex-wrap gap-1 mt-1">
                {selectedConversation.contact.tags.map((tag) => (
                  <span key={tag} className="px-2 py-0.5 bg-secondary text-secondary-foreground rounded text-xs">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
