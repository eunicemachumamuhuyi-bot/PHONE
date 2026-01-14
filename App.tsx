
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import HomeView from './components/HomeView';
import ChatView from './components/ChatView';
import PhoneView from './components/PhoneView';
import ContactsView from './components/ContactsView';
import { AppTab, Contact, CallLog, CallType, Message } from './types';

const INITIAL_CONTACTS: Contact[] = [
  { id: '1', name: 'Alice Wambui', number: '0712345678', initials: 'AW', color: 'bg-pink-500' },
  { id: '2', name: 'Bob Maina', number: '0722112233', initials: 'BM', color: 'bg-blue-500' },
  { id: '3', name: 'Catherine Koech', number: '0733884455', initials: 'CK', color: 'bg-emerald-500' },
  { id: '4', name: 'David Otieno', number: '0700990099', initials: 'DO', color: 'bg-orange-500' },
  { id: '5', name: 'Esther Njeri', number: '0744556677', initials: 'EN', color: 'bg-purple-500' },
  { id: '6', name: 'Jacob (Co-op Bank)', number: '*667#', initials: 'CB', color: 'bg-green-600' },
  { id: '7', name: 'M-Pesa Services', number: '*334#', initials: 'MP', color: 'bg-green-500' },
  { id: '8', name: 'Safaricom Airtime', number: '*144#', initials: 'SA', color: 'bg-red-500' },
];

const INITIAL_CALL_LOGS: CallLog[] = [
  { id: '101', number: '0712345678', name: 'Alice Wambui', type: 'incoming', timestamp: Date.now() - 1000 * 60 * 60 * 2 },
  { id: '102', number: '0722112233', name: 'Bob Maina', type: 'missed', timestamp: Date.now() - 1000 * 60 * 60 * 5 },
];

const CONTACT_COLORS = ['bg-pink-500', 'bg-blue-500', 'bg-emerald-500', 'bg-orange-500', 'bg-purple-500', 'bg-red-500', 'bg-indigo-500', 'bg-teal-500'];

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.HOME);
  const [currentThemeColor, setCurrentThemeColor] = useState('#ffffff');
  const [voicemailCount, setVoicemailCount] = useState(1);
  const [contacts, setContacts] = useState<Contact[]>(INITIAL_CONTACTS);
  const [callLogs, setCallLogs] = useState<CallLog[]>(INITIAL_CALL_LOGS);
  
  const [conversations, setConversations] = useState<Record<string, Message[]>>({
    '1': [
      { id: 'm1', role: 'assistant', content: "Hey Jacob! Don't forget our meeting at 3 PM.", timestamp: Date.now() - 1000 * 60 * 30 }
    ],
    '2': [
      { id: 'm2', role: 'assistant', content: "Can you send me the documents?", timestamp: Date.now() - 1000 * 60 * 120 }
    ]
  });
  const [activeConversationId, setActiveConversationId] = useState<string | null>(null);
  
  const [externalCallTrigger, setExternalCallTrigger] = useState<{number: string} | null>(null);
  const [isAddingContact, setIsAddingContact] = useState(false);

  useEffect(() => {
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', currentThemeColor);
    }
    document.documentElement.style.setProperty('--app-bg', currentThemeColor);
  }, [currentThemeColor]);

  const handleThemeChange = (color: string) => {
    setCurrentThemeColor(color);
  };

  const initiateCall = (number: string) => {
    setExternalCallTrigger({ number });
    setActiveTab(AppTab.PHONE);
  };

  const initiateMessage = (contact: Contact) => {
    setActiveConversationId(contact.id);
    setActiveTab(AppTab.MESSAGES);
  };

  const handleSaveContact = (name: string, number: string) => {
    const initials = name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    const newContact: Contact = {
      id: Date.now().toString(),
      name,
      number,
      initials,
      color: CONTACT_COLORS[Math.floor(Math.random() * CONTACT_COLORS.length)]
    };
    setContacts(prev => [...prev, newContact]);
    setIsAddingContact(false);
  };

  const deleteContact = (id: string) => {
    setContacts(prev => prev.filter(c => c.id !== id));
    // Also clean up conversations and call logs if needed
    setConversations(prev => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  const deleteConversation = (contactId: string) => {
    setConversations(prev => {
      const next = { ...prev };
      delete next[contactId];
      return next;
    });
  };

  const renderContent = () => {
    switch (activeTab) {
      case AppTab.HOME:
        return (
          <HomeView 
            voicemailCount={voicemailCount}
            onNavigate={(tab) => {
              setActiveTab(tab);
              handleThemeChange('#ffffff');
            }} 
          />
        );
      case AppTab.MESSAGES:
        return (
          <ChatView 
            contacts={contacts}
            conversations={conversations}
            setConversations={setConversations}
            activeConversationId={activeConversationId}
            setActiveConversationId={setActiveConversationId}
            onDeleteConversation={deleteConversation}
          />
        );
      case AppTab.PHONE:
        return (
          <PhoneView 
            voicemailCount={voicemailCount}
            setVoicemailCount={setVoicemailCount}
            onThemeChange={handleThemeChange}
            contacts={contacts}
            callLogs={callLogs}
            setCallLogs={setCallLogs}
            externalCall={externalCallTrigger}
            clearExternalCall={() => setExternalCallTrigger(null)}
            isAddingContact={isAddingContact}
            setIsAddingContact={setIsAddingContact}
            onSaveContact={handleSaveContact}
            onDeleteContact={deleteContact}
            onCall={initiateCall}
            onMessage={initiateMessage}
          />
        );
      case AppTab.CONTACTS:
        return (
          <ContactsView 
            contacts={contacts} 
            onAddContact={() => {
                setIsAddingContact(true);
                setActiveTab(AppTab.PHONE);
            }}
            onCall={initiateCall}
            onMessage={initiateMessage}
            onDeleteContact={deleteContact}
          />
        );
      default:
        return <HomeView onNavigate={setActiveTab} />;
    }
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={(tab) => {
      setActiveTab(tab);
      handleThemeChange('#ffffff');
    }}>
      <div className="animate-in fade-in duration-500 h-full overflow-hidden">
        {renderContent()}
      </div>
    </Layout>
  );
};

export default App;
