const contacts = [
  { name: 'Aarav Mehta', phone: '+91 98765 43210', channel: 'WhatsApp', status: 'New order', unread: 3, tag: 'Hot' },
  { name: 'Mia Thompson', phone: '+1 415 555 0199', channel: 'Instagram', status: 'Needs price list', unread: 1, tag: 'Lead' },
  { name: 'Support Lead', phone: '+44 7700 900123', channel: 'Telegram', status: 'Webhook received', unread: 0, tag: 'Support' },
  { name: 'Facebook Page', phone: 'Messenger', channel: 'Messenger', status: 'Asked for demo', unread: 2, tag: 'Demo' },
];
const conversations = [
  { from: 'customer', text: 'Hi wOOw team, mujhe WhatsApp Business automation chahiye.', time: '10:42' },
  { from: 'agent', text: 'Bilkul! Aap catalog, campaigns, auto reply aur team inbox yahin manage kar sakte hain.', time: '10:43' },
  { from: 'customer', text: 'Kya broadcast aur labels bhi milenge?', time: '10:44' },
];
const automations = ['Welcome message on new chat','Assign high-value leads to sales','Send payment reminder after 24h','AI reply draft for FAQs'];
let selectedContact = contacts[0];
let messages = [...conversations];
let darkMode = false;
const icon = (name) => `<span class="svg">${name}</span>`;
const app = document.getElementById('root');
function render() {
  const unread = contacts.reduce((sum, contact) => sum + contact.unread, 0);
  app.innerHTML = `<main class="app ${darkMode ? 'dark' : ''}">
    <nav class="navbar"><div class="brand"><span class="logo">wOOw</span><strong>WhatsApp Business</strong></div><div class="nav-links"><a>Features</a><a>Pricing</a><a>Testimonials</a></div><div class="nav-actions"><button class="ghost">🌐 English</button><button id="dark" class="icon">🌙</button><button class="ghost">Sign in</button></div></nav>
    <section class="hero"><div class="hero-copy"><div class="pill">✨ Multi-channel inbox, automation and AI in one workspace <b>NEW</b></div><h1>The #1 <span>WhatsApp Business</span> growth platform</h1><p>Ek clean workspace jahan sales, support, broadcasts, catalog, payments, REST API aur AI auto-replies ek saath kaam karte hain.</p><div class="chips"><span>Smart Inbox</span><span>Flow Builder</span><span>AI Assistant</span><span>Broadcasting</span><span>Webhooks</span></div><div class="cta"><button class="primary">Get started free ›</button><button class="play">▶ See how it works</button></div><div class="rating"><span class="avatar green">WA</span><span class="avatar pink">IG</span><span class="avatar blue">TG</span><span class="stars">★★★★★</span><b>50,000+</b> businesses worldwide</div></div>${mockup()}</section>
    <section class="stats"><div class="stat"><span>↗</span><b>2.4B+</b><small>Messages delivered</small></div><div class="stat"><span>⚡</span><b>94%</b><small>Open rate</small></div><div class="stat"><span>🛡</span><b>99.9%</b><small>Uptime SLA</small></div><div class="stat"><span>👥</span><b>50K+</b><small>Businesses worldwide</small></div></section>
    <section class="workspace"><aside class="sidebar"><button class="compose">+ New campaign</button>${['Inbox','Contacts','Broadcasts','Automation','Analytics','Settings'].map((item,i)=>`<button class="${i===0?'active ':''}menu">${['💬','👥','📨','🤖','📊','⚙️'][i]} ${item}</button>`).join('')}</aside>
    <section class="panel contact-panel"><div class="panel-head"><h2>Unified Inbox</h2><span>${unread} unread</span></div><label class="search">🔎<input placeholder="Search customers"></label>${contacts.map(contactButton).join('')}</section>
    <section class="panel chat-panel"><div class="panel-head"><div><h2>${selectedContact.name}</h2><small>${selectedContact.phone} · ${selectedContact.tag}</small></div><button class="live">Live</button></div><div class="messages">${messages.map(messageBubble).join('')}</div><div class="composer"><textarea id="message">Hello! Thanks for contacting wOOw Business. How can we help you today?</textarea><button id="send">📨 Send</button></div></section>
    <aside class="panel automation-panel"><div class="panel-head"><h2>Smart Automation</h2><b>🤖</b></div>${automations.map(flow=>`<div class="flow">✅<span>${flow}</span></div>`).join('')}<div class="campaign-card">🔔 <b>Broadcast ready</b><p>Segment customers, schedule offers and track replies from one dashboard.</p></div><div class="payment-card">💳 <b>Payments</b><p>Send payment links and automatic reminders after checkout.</p></div></aside></section></main>`;
  document.getElementById('dark')?.addEventListener('click', () => { darkMode = !darkMode; render(); });
  document.getElementById('send')?.addEventListener('click', sendMessage);
  document.querySelectorAll('[data-contact]').forEach((button) => button.addEventListener('click', () => { selectedContact = contacts[Number(button.dataset.contact)]; render(); }));
}
function contactButton(contact, index) { return `<button data-contact="${index}" class="contact ${selectedContact.name === contact.name ? 'selected' : ''}"><span class="avatar green">${contact.name.slice(0,2).toUpperCase()}</span><span><b>${contact.name}</b><small>${contact.status} · ${contact.channel}</small></span>${contact.unread > 0 ? `<em>${contact.unread}</em>` : ''}</button>`; }
function messageBubble(msg, index) { return `<div class="bubble ${msg.from === 'agent' ? 'agent' : ''}"><p>${msg.text}</p><small>${msg.time}</small></div>`; }
function mockup(){return `<div class="mockup"><div class="window"><span></span><span></span><span></span><b>Multi-channel workspace</b></div><div class="mock-columns"><div class="channel">💬<span>WhatsApp</span><span>Messenger</span><span>Telegram</span><span>Instagram</span></div><div class="preview-list">${contacts.map(c=>`<div class="mini-card"><b>${c.name}</b><small>${c.status}</small>${c.unread?`<em>${c.unread}</em>`:''}</div>`).join('')}</div><div class="preview-auto"><h3>AI + Flow Builder</h3>${automations.slice(0,3).map(a=>`<p>✅ ${a}</p>`).join('')}<div class="sent">➤ 2,418 messages automated</div></div></div></div>`;}
function sendMessage(){ const textarea = document.getElementById('message'); const text = textarea.value.trim(); if (!text) return; messages.push({ from:'agent', text, time:'Now' }); render(); }
render();
