import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Send, Plus, MessageSquare, CreditCard, CheckCircle, Users, Globe } from 'lucide-react';

const CHAT_HISTORY = [
  { id: 'cos', title: 'What is the COS system?', time: '2 min ago', section: 'Today' },
  { id: 'github', title: 'How do I request GitHub access?', time: '1 hr ago', section: 'Today' },
  { id: 'lead', title: 'Who is my team lead?', time: 'Yesterday', section: 'Yesterday' },
  { id: 'kyc', title: 'KYC verification overview', time: 'Yesterday', section: 'Yesterday' },
  { id: 'pager', title: 'PagerDuty on-call setup', time: 'Yesterday', section: 'Yesterday' },
];

const QUICK_TOPICS = [
  { icon: CreditCard, label: 'Payments' },
  { icon: CheckCircle, label: 'KYC' },
  { icon: Users, label: 'Team' },
  { icon: Globe, label: 'DevOps' },
];

const INITIAL_MESSAGES = [
  {
    sender: 'ai',
    text: "Hey Jordan! 👋 I'm your onboarding assistant, connected to TD Wealth's internal knowledge base. Ask me about <strong>systems, teams, processes, or your tasks</strong> and I'll pull up what you need.",
  },
  { sender: 'user', text: 'What is the Client Onboarding System?' },
  {
    sender: 'ai',
    text: 'The <strong>Client Onboarding System (COS)</strong> is TD Wealth\'s main platform for registering new clients. It handles:<br><br>• Identity verification (KYC)<br>• Risk scoring via RMS<br>• Document collection<br>• Account activation<br><br>It cut onboarding time from 5 days to under 24 hours. As a Payments Engineer, you\'ll integrate with COS via its internal API. <strong>Marcus Lee</strong> owns the architecture — you have a 1:1 with him today at 4 PM! 🎉',
  },
];

const SUGGESTION_RESPONSES = {
  'Who owns KYC?': 'The KYC process is owned by the <strong>Compliance & Risk team</strong>. Reach out to <strong>Rita Chen</strong> (Compliance Lead) for policy questions, and <strong>James Morris</strong> (AML Officer) for high-risk or PEP cases.',
  'How do I request production access?': 'To get production access: (1) Submit a ticket in <strong>ServiceNow</strong> under "Access Requests", (2) Get approval from <strong>Sara Ali</strong>, and (3) For systems like Datadog or AWS Prod, a senior engineer must co-sign. Expect 1–3 business days.',
  'Explain the deployment process': 'Deployments go through 5 stages:<br><br>1. <strong>Branch & PR</strong> — feature branch, at least 1 reviewer<br>2. <strong>CI pipeline</strong> — GitHub Actions tests & security scans run automatically<br>3. <strong>Staging deploy</strong> — auto-deployed, QA runs regression<br>4. <strong>CAB review</strong> — only for payment-critical changes<br>5. <strong>Production</strong> — deployed in the maintenance window (Sat 2–4 AM)',
  "What's my first task today?": "Top priority today is <strong>requesting GitHub Enterprise access</strong> via ServiceNow — tag Marcus Lee as your sponsor. This is blocking your environment setup. Second is wrapping up the <strong>local dev environment</strong> before your 4 PM 1:1 with Marcus! 💪",
};

const FALLBACK = "I searched the TD Wealth knowledge base. For this one, I'd recommend checking with <strong>Sara Ali</strong> directly or browsing the Knowledge Hub. Anything else I can help with?";

export default function AIAssistant() {
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [suggestions, setSuggestions] = useState([
    'Who owns KYC?',
    'How do I request production access?',
    'Explain the deployment process',
    "What's my first task today?",
  ]);
  const [activeChat, setActiveChat] = useState('cos');
  const msgEndRef = useRef(null);

  useEffect(() => {
    msgEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const addResponse = (question) => {
    setMessages((prev) => [...prev, { sender: 'user', text: question }]);
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      const answer = SUGGESTION_RESPONSES[question] || FALLBACK;
      setMessages((prev) => [...prev, { sender: 'ai', text: answer }]);
    }, 900);
  };

  const handleSuggestion = (text) => {
    setSuggestions((prev) => prev.filter((s) => s !== text));
    addResponse(text);
  };

  const handleSend = () => {
    const v = inputValue.trim();
    if (!v) return;
    setInputValue('');
    addResponse(v);
  };

  const sections = {};
  CHAT_HISTORY.forEach((c) => {
    if (!sections[c.section]) sections[c.section] = [];
    sections[c.section].push(c);
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="ai-page"
    >
      <div className="ai-shell">
        {/* Left sidebar - conversations */}
        <div className="ai-left">
          <div className="ai-left-top">
            <span className="ai-left-title">Conversations</span>
            <button className="ai-new-btn">
              <Plus size={11} /> New
            </button>
          </div>
          <div className="ai-chat-list">
            {Object.entries(sections).map(([section, chats]) => (
              <div key={section}>
                <div className="ai-chat-section">{section}</div>
                {chats.map((chat) => (
                  <div
                    key={chat.id}
                    className={`ai-chat-item ${activeChat === chat.id ? 'active' : ''}`}
                    onClick={() => setActiveChat(chat.id)}
                  >
                    <div className="ai-chat-item-title">{chat.title}</div>
                    <div className="ai-chat-item-time">{chat.time}</div>
                  </div>
                ))}
              </div>
            ))}
          </div>
          <div className="ai-quick-topics">
            <div className="ai-quick-label">Quick topics</div>
            <div className="ai-quick-chips">
              {QUICK_TOPICS.map(({ icon: Icon, label }) => (
                <button key={label} className="ai-quick-chip" onClick={() => addResponse(`Tell me about ${label}`)}>
                  <Icon size={10} /> {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right - chat area */}
        <div className="ai-right">
          <div className="ai-status-bar">
            <div className="ai-status-left">
              <div className="ai-status-dot" />
              <span>EasyOnBoard Assistant</span>
            </div>
            <div className="ai-ctx-pill">Payments team · Day 3</div>
          </div>

          <div className="ai-messages">
            {messages.map((msg, i) => (
              <div key={i} className="ai-msg-wrap">
                <div className={`ai-msg-sender ${msg.sender === 'user' ? 'right' : ''}`}>
                  {msg.sender === 'user' ? 'You' : 'EasyOnBoard AI'}
                </div>
                {msg.sender === 'user' ? (
                  <div className="ai-msg-user-row">
                    <div className="ai-msg-user-bubble">{msg.text}</div>
                  </div>
                ) : (
                  <div className="ai-msg-ai-row">
                    <div className="ai-avatar">
                      <MessageSquare size={14} />
                    </div>
                    <div
                      className="ai-msg-ai-bubble"
                      dangerouslySetInnerHTML={{ __html: msg.text }}
                    />
                  </div>
                )}
              </div>
            ))}
            {isTyping && (
              <div className="ai-msg-wrap">
                <div className="ai-msg-sender">EasyOnBoard AI</div>
                <div className="ai-msg-ai-row">
                  <div className="ai-avatar">
                    <MessageSquare size={14} />
                  </div>
                  <div className="ai-msg-ai-bubble">
                    <span className="ai-typing-dots">
                      <span /><span /><span />
                    </span>
                  </div>
                </div>
              </div>
            )}
            <div ref={msgEndRef} />
          </div>

          {suggestions.length > 0 && (
            <div className="ai-suggestions">
              {suggestions.map((s) => (
                <button key={s} className="ai-sugg-btn" onClick={() => handleSuggestion(s)}>
                  {s}
                </button>
              ))}
            </div>
          )}

          <div className="ai-input-bar">
            <div className="ai-input-inner">
              <input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask anything about your onboarding..."
              />
              <button className="ai-send-btn" onClick={handleSend}>
                <Send size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
