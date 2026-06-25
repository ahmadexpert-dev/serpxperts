import { useEffect, useRef, useState } from 'react';

const RESPONSES = [
  {
    pattern: /price|cost|pricing|package|how much/,
    response:
      '💰 Our Packages:\n\n• Starter — $299 (5 guest posts, DA 35+)\n• Pro — $599 (10 posts, DA 50+)\n• Enterprise — $1,299 (20 posts, DA 70+)\n\nAll permanent dofollow links. Want a custom quote?',
  },
  {
    pattern: /service|offer|what do you|do you do/,
    response:
      '🎯 Our Services:\n\n• Guest Posting (DA 35-70+)\n• Link Insertion / Niche Edits\n• SEO Article Writing\n• Digital PR\n• Local SEO Links\n• Link Audit & Cleanup\n\nAll 100% white-hat, manual outreach only.',
  },
  {
    pattern: /time|delivery|how long|turnaround|when/,
    response:
      '⏱️ Delivery Timeline:\n\n• Strategy: Within 48 hours\n• Starter: 7-14 business days\n• Pro: 10-18 business days\n• Enterprise: 14-21 business days\n\nRush delivery available on request!',
  },
  {
    pattern: /safe|white hat|penalty|risk|google safe/,
    response:
      '🛡️ 100% White-Hat & Safe:\n\n• Manual outreach only\n• Real editorial sites with traffic\n• No PBNs, no spam, no shortcuts\n• Fully compliant with Google\'s guidelines\n• Zero penalty risk — built to last',
  },
  {
    pattern: /niche|category|industry|what niche/,
    response:
      '🎨 We cover most niches:\n\nSaaS, E-commerce, Finance, Health, Real Estate, Travel, Tech, B2B, and more.\n\nEvery link is placed on niche-relevant sites for maximum topical authority.',
  },
  {
    pattern: /report|track|proof|see|metrics/,
    response:
      '📊 Full Transparency:\n\nEvery order includes:\n• Live URLs with DA/DR metrics\n• Traffic estimates\n• Indexation status\n• Ranking impact tracking\n\nYou see exactly what you paid for.',
  },
  {
    pattern: /contact|email|phone|reach|call/,
    response: '📧 Contact us:\n\n• Email: support@serpxperts.com\n• Response time: Under 4 hours\n• Hours: Mon-Fri, 9 AM - 7 PM EST\n\nFill out the contact form for fastest response!',
  },
  {
    pattern: /hello|hi|hey|sup|yo/,
    response:
      "👋 Hey there! I'm SERP-AI, your SEO assistant.\n\nAsk me about:\n• Our services & pricing\n• Delivery timelines\n• Link safety & guarantees\n• Niche coverage\n• Or anything SEO-related!",
  },
  { pattern: /thank|thanks|appreciate|thx/, response: "😊 You're welcome! Happy to help. Feel free to ask anything else — I'm here 24/7!" },
  { pattern: /bye|goodbye|cya|see ya|later/, response: "👋 Catch you later! Come back anytime you need SEO help. Let's get you to Page 1! 🚀" },
];

function getBotResponse(message) {
  const msg = message.toLowerCase();
  for (const item of RESPONSES) {
    if (item.pattern.test(msg)) return item.response;
  }
  return "🤔 Great question! For the most accurate answer, I'd recommend speaking with our team directly.\n\n📧 support@serpxperts.com\n⏱️ We reply within 4 hours\n\nIs there anything else I can help you with?";
}

const QUICK_BUTTONS = ['Services', 'Pricing', 'Delivery', 'Safety'];

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { isUser: false, text: "👋 Hey! I'm SERP-AI. Ask me about our services, pricing, delivery, or anything SEO-related!", time: 'Now' },
  ]);
  const [input, setInput] = useState('');
  const messagesRef = useRef(null);

  useEffect(() => {
    if (messagesRef.current) {
      messagesRef.current.scrollTop = messagesRef.current.scrollHeight;
    }
  }, [messages]);

  const timeNow = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  const send = (text) => {
    if (!text.trim()) return;
    setMessages((prev) => [...prev, { isUser: true, text, time: timeNow() }]);
    setTimeout(() => {
      setMessages((prev) => [...prev, { isUser: false, text: getBotResponse(text), time: timeNow() }]);
    }, 500 + Math.random() * 500);
  };

  const handleSend = () => {
    const text = input.trim();
    if (!text) return;
    send(text);
    setInput('');
  };

  return (
    <>
      <button
        className="chat-btn"
        aria-label="Open chat"
        aria-expanded={open}
        aria-controls="chat-window"
        onClick={() => setOpen((v) => !v)}
      >
        💬
      </button>

      <div id="chat-window" className={`chat-window ${open ? 'active' : ''}`} role="dialog" aria-modal="true" aria-label="Chat with SERP-AI">
        <div className="chat-header">
          <div className="chat-avatar">🤖</div>
          <div className="chat-info">
            <div className="chat-name">SERP-AI</div>
            <div className="chat-status">● Online — Instant Replies</div>
          </div>
          <button className="chat-close" aria-label="Close chat" onClick={() => setOpen(false)}>
            ✕
          </button>
        </div>
        <div className="chat-messages" aria-live="polite" ref={messagesRef}>
          {messages.map((m, i) => (
            <div className={`chat-msg ${m.isUser ? 'user' : 'bot'}`} key={i}>
              <div className="msg-bubble" style={{ whiteSpace: 'pre-line' }}>
                {m.text}
              </div>
              <div className="msg-time">{m.time}</div>
            </div>
          ))}
        </div>
        <div className="chat-quick">
          {QUICK_BUTTONS.map((label) => (
            <button className="quick-btn" key={label} onClick={() => send(label)}>
              {label}
            </button>
          ))}
        </div>
        <div className="chat-input-row">
          <input
            type="text"
            className="chat-input"
            placeholder="Ask anything…"
            aria-label="Message"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleSend();
            }}
          />
          <button className="chat-send" aria-label="Send message" onClick={handleSend}>
            ↑
          </button>
        </div>
      </div>
    </>
  );
}
