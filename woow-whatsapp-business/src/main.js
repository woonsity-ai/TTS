const STORAGE_KEY = 'woow-whatsapp-business-state';

const defaultContacts = [
  { name: 'Aarav Mehta', phone: '+91 98765 43210', channel: 'WhatsApp', status: 'New order', unread: 3, tag: 'Hot' },
  { name: 'Mia Thompson', phone: '+1 415 555 0199', channel: 'Instagram', status: 'Needs price list', unread: 1, tag: 'Lead' },
  { name: 'Support Lead', phone: '+44 7700 900123', channel: 'Telegram', status: 'Webhook received', unread: 0, tag: 'Support' },
  { name: 'Facebook Page', phone: 'Messenger', channel: 'Messenger', status: 'Asked for demo', unread: 2, tag: 'Demo' },
];

const defaultMessages = [
  { from: 'customer', text: 'Hi wOOw team, mujhe WhatsApp Business automation chahiye.', time: '10:42' },
  { from: 'agent', text: 'Bilkul! Aap catalog, campaigns, auto reply aur team inbox yahin manage kar sakte hain.', time: '10:43' },
  { from: 'customer', text: 'Kya broadcast aur labels bhi milenge?', time: '10:44' },
];

const defaultState = {
  activeTab: 'Inbox',
  contacts: defaultContacts,
  selectedContactIndex: 0,
  messagesByContact: Object.fromEntries(defaultContacts.map((contact) => [contact.phone, defaultMessages])),
  darkMode: false,
  campaigns: [
    { title: 'Weekend offer', segment: 'Hot leads', status: 'Scheduled', sent: 1240, replies: 318 },
    { title: 'Payment reminder', segment: 'Pending invoices', status: 'Running', sent: 420, replies: 166 },
  ],
  automations: [
    { title: 'Welcome message on new chat', enabled: true },
    { title: 'Assign high-value leads to sales', enabled: true },
    { title: 'Send payment reminder after 24h', enabled: true },
    { title: 'AI reply draft for FAQs', enabled: false },
  ],
};

let state = loadState();
const app = document.getElementById('root');

function loadState() {
  try {
    return { ...defaultState, ...JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') };
  } catch {
    return structuredClone(defaultState);
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function render() {
  const selectedContact = state.contacts[state.selectedContactIndex] || state.contacts[0];
  const unread = state.contacts.reduce((sum, contact) => sum + contact.unread, 0);
  const messages = state.messagesByContact[selectedContact.phone] || [];

  app.innerHTML = `<main class="app ${state.darkMode ? 'dark' : ''}">
    <nav class="navbar">
      <div class="brand"><span class="logo">wOOw</span><strong>WhatsApp Business Suite</strong></div>
      <div class="nav-links"><a>Features</a><a>Pricing</a><a>Testimonials</a></div>
      <div class="nav-actions"><button class="ghost">🌐 English</button><button id="dark" class="icon">🌙</button><button class="ghost">Sign in</button></div>
    </nav>

    <section class="hero">
      <div class="hero-copy">
        <div class="pill">✨ Multi-channel inbox, automation, campaign and CRM in one workspace <b>LIVE DEMO</b></div>
        <h1>The #1 <span>WhatsApp Business</span> growth platform</h1>
        <p>Sales, support, broadcasts, customer labels, payment reminders, REST API-ready exports aur AI auto-replies ek hi full working browser app mein.</p>
        <div class="chips"><span>Smart Inbox</span><span>Flow Builder</span><span>Campaigns</span><span>CRM Contacts</span><span>Analytics</span></div>
        <div class="cta"><button data-tab="Inbox" class="primary">Open workspace ›</button><button data-tab="Automation" class="play">▶ Build automation</button></div>
      </div>
      ${mockup()}
    </section>

    <section class="stats">
      <div class="stat"><span>↗</span><b>2.4B+</b><small>Messages delivered</small></div>
      <div class="stat"><span>⚡</span><b>94%</b><small>Open rate</small></div>
      <div class="stat"><span>💬</span><b>${unread}</b><small>Unread conversations</small></div>
      <div class="stat"><span>👥</span><b>${state.contacts.length}</b><small>CRM contacts</small></div>
    </section>

    <section class="workspace">
      <aside class="sidebar"><button data-tab="Campaigns" class="compose">+ New campaign</button>${['Inbox','Contacts','Campaigns','Automation','Analytics','Settings'].map(menuButton).join('')}</aside>
      ${workspaceContent(selectedContact, messages, unread)}
    </section>
  </main>`;

  bindEvents(selectedContact);
}

function menuButton(item) {
  const icons = { Inbox: '💬', Contacts: '👥', Campaigns: '📨', Automation: '🤖', Analytics: '📊', Settings: '⚙️' };
  return `<button data-tab="${item}" class="${state.activeTab === item ? 'active ' : ''}menu">${icons[item]} ${item}</button>`;
}

function workspaceContent(selectedContact, messages, unread) {
  if (state.activeTab === 'Contacts') return contactsView();
  if (state.activeTab === 'Campaigns') return campaignsView();
  if (state.activeTab === 'Automation') return automationView();
  if (state.activeTab === 'Analytics') return analyticsView(unread);
  if (state.activeTab === 'Settings') return settingsView();
  return inboxView(selectedContact, messages, unread);
}

function inboxView(selectedContact, messages, unread) {
  return `<section class="panel contact-panel"><div class="panel-head"><h2>Unified Inbox</h2><span>${unread} unread</span></div><label class="search">🔎<input id="search" placeholder="Search customers"></label><div id="contactList">${state.contacts.map(contactButton).join('')}</div></section>
    <section class="panel chat-panel"><div class="panel-head"><div><h2>${selectedContact.name}</h2><small>${selectedContact.phone} · ${selectedContact.tag}</small></div><button class="live">Live</button></div><div class="messages">${messages.map(messageBubble).join('')}</div><div class="quick-replies"><button data-template="Thank you for contacting wOOw. Our team will reply shortly.">Thanks</button><button data-template="Please share your business name and requirement.">Ask details</button><button data-template="Here is your payment link: https://pay.example.com/woow">Payment link</button></div><div class="composer"><textarea id="message">Hello! Thanks for contacting wOOw Business. How can we help you today?</textarea><button id="send">📨 Send</button></div></section>
    <aside class="panel automation-panel"><div class="panel-head"><h2>Smart Automation</h2><b>🤖</b></div>${state.automations.map(flowCard).join('')}<div class="campaign-card">🔔 <b>Broadcast ready</b><p>Segment customers, schedule offers and track replies from one dashboard.</p></div></aside>`;
}

function contactsView() {
  return `<section class="panel wide"><div class="panel-head"><h2>CRM Contacts</h2><span>${state.contacts.length} saved</span></div><form id="contactForm" class="form-grid"><input name="name" placeholder="Customer name" required><input name="phone" placeholder="Phone / channel id" required><input name="channel" placeholder="Channel" value="WhatsApp"><input name="tag" placeholder="Label" value="Lead"><button>Add contact</button></form><div class="table">${state.contacts.map((c) => `<div><b>${c.name}</b><small>${c.phone}</small><span>${c.channel}</span><em>${c.tag}</em></div>`).join('')}</div></section>`;
}

function campaignsView() {
  return `<section class="panel wide"><div class="panel-head"><h2>Broadcast Campaigns</h2><span>${state.campaigns.length} campaigns</span></div><form id="campaignForm" class="form-grid"><input name="title" placeholder="Campaign title" required><input name="segment" placeholder="Customer segment" required><select name="status"><option>Scheduled</option><option>Running</option><option>Draft</option></select><button>Create campaign</button></form><div class="campaign-grid">${state.campaigns.map((c) => `<article class="campaign-card"><b>${c.title}</b><p>${c.segment} · ${c.status}</p><small>${c.sent} sent · ${c.replies} replies</small></article>`).join('')}</div></section>`;
}

function automationView() {
  return `<section class="panel wide"><div class="panel-head"><h2>Flow Builder</h2><span>No-code</span></div><form id="automationForm" class="form-grid"><input name="title" placeholder="Automation rule" required><button>Add rule</button></form>${state.automations.map((flow, index) => `<button data-flow="${index}" class="flow">${flow.enabled ? '✅' : '⭕'}<span>${flow.title}</span><small>${flow.enabled ? 'Enabled' : 'Paused'}</small></button>`).join('')}</section>`;
}

function analyticsView(unread) {
  const sent = state.campaigns.reduce((sum, campaign) => sum + campaign.sent, 0);
  const replies = state.campaigns.reduce((sum, campaign) => sum + campaign.replies, 0);
  return `<section class="panel wide"><div class="panel-head"><h2>Analytics</h2><span>Today</span></div><div class="analytics"><div><b>${sent}</b><small>Messages sent</small></div><div><b>${replies}</b><small>Replies</small></div><div><b>${Math.round((replies / sent) * 100)}%</b><small>Reply rate</small></div><div><b>${unread}</b><small>Open tasks</small></div></div></section>`;
}

function settingsView() {
  return `<section class="panel wide"><div class="panel-head"><h2>Business Settings</h2><span>Local demo</span></div><div class="settings-list"><p><b>Business name:</b> wOOw</p><p><b>WhatsApp API:</b> Ready for backend integration</p><p><b>Data storage:</b> Browser localStorage for this demo</p><button id="reset" class="danger">Reset demo data</button></div></section>`;
}

function contactButton(contact, index) {
  return `<button data-contact="${index}" class="contact ${state.selectedContactIndex === index ? 'selected' : ''}"><span class="avatar green">${contact.name.slice(0, 2).toUpperCase()}</span><span><b>${contact.name}</b><small>${contact.status} · ${contact.channel}</small></span>${contact.unread > 0 ? `<em>${contact.unread}</em>` : ''}</button>`;
}

function messageBubble(msg) {
  return `<div class="bubble ${msg.from === 'agent' ? 'agent' : ''}"><p>${msg.text}</p><small>${msg.time}</small></div>`;
}

function flowCard(flow) {
  return `<div class="flow">${flow.enabled ? '✅' : '⭕'}<span>${flow.title}</span></div>`;
}

function mockup() {
  return `<div class="mockup"><div class="window"><span></span><span></span><span></span><b>Multi-channel workspace</b></div><div class="mock-columns"><div class="channel">💬<span>WhatsApp</span><span>Messenger</span><span>Telegram</span><span>Instagram</span></div><div class="preview-list">${state.contacts.slice(0, 4).map((c) => `<div class="mini-card"><b>${c.name}</b><small>${c.status}</small>${c.unread ? `<em>${c.unread}</em>` : ''}</div>`).join('')}</div><div class="preview-auto"><h3>AI + Flow Builder</h3>${state.automations.slice(0, 3).map((a) => `<p>✅ ${a.title}</p>`).join('')}<div class="sent">➤ 2,418 messages automated</div></div></div></div>`;
}

function bindEvents(selectedContact) {
  document.getElementById('dark')?.addEventListener('click', () => update({ darkMode: !state.darkMode }));
  document.querySelectorAll('[data-tab]').forEach((button) => button.addEventListener('click', () => update({ activeTab: button.dataset.tab })));
  document.querySelectorAll('[data-contact]').forEach((button) => button.addEventListener('click', () => update({ selectedContactIndex: Number(button.dataset.contact) })));
  document.querySelectorAll('[data-template]').forEach((button) => button.addEventListener('click', () => { document.getElementById('message').value = button.dataset.template; }));
  document.getElementById('send')?.addEventListener('click', () => sendMessage(selectedContact));
  document.getElementById('search')?.addEventListener('input', filterContacts);
  document.getElementById('contactForm')?.addEventListener('submit', addContact);
  document.getElementById('campaignForm')?.addEventListener('submit', addCampaign);
  document.getElementById('automationForm')?.addEventListener('submit', addAutomation);
  document.querySelectorAll('[data-flow]').forEach((button) => button.addEventListener('click', () => toggleFlow(Number(button.dataset.flow))));
  document.getElementById('reset')?.addEventListener('click', resetDemo);
}

function update(patch) {
  state = { ...state, ...patch };
  saveState();
  render();
}

function sendMessage(contact) {
  const textarea = document.getElementById('message');
  const text = textarea.value.trim();
  if (!text) return;
  const key = contact.phone;
  state.messagesByContact[key] = [...(state.messagesByContact[key] || []), { from: 'agent', text, time: 'Now' }];
  state.contacts[state.selectedContactIndex].unread = 0;
  textarea.value = '';
  saveState();
  render();
}

function filterContacts(event) {
  const search = event.target.value.toLowerCase();
  document.getElementById('contactList').innerHTML = state.contacts
    .map((contact, index) => ({ contact, index }))
    .filter(({ contact }) => `${contact.name} ${contact.phone} ${contact.channel} ${contact.tag}`.toLowerCase().includes(search))
    .map(({ contact, index }) => contactButton(contact, index))
    .join('');
  bindEvents(state.contacts[state.selectedContactIndex]);
}

function addContact(event) {
  event.preventDefault();
  const form = new FormData(event.target);
  const contact = { name: form.get('name'), phone: form.get('phone'), channel: form.get('channel'), tag: form.get('tag'), status: 'New customer', unread: 0 };
  state.contacts.push(contact);
  state.messagesByContact[contact.phone] = [];
  update({ selectedContactIndex: state.contacts.length - 1, activeTab: 'Inbox' });
}

function addCampaign(event) {
  event.preventDefault();
  const form = new FormData(event.target);
  state.campaigns.unshift({ title: form.get('title'), segment: form.get('segment'), status: form.get('status'), sent: 0, replies: 0 });
  update({ activeTab: 'Campaigns' });
}

function addAutomation(event) {
  event.preventDefault();
  state.automations.push({ title: new FormData(event.target).get('title'), enabled: true });
  update({ activeTab: 'Automation' });
}

function toggleFlow(index) {
  state.automations[index].enabled = !state.automations[index].enabled;
  update({ activeTab: 'Automation' });
}

function resetDemo() {
  localStorage.removeItem(STORAGE_KEY);
  state = structuredClone(defaultState);
  render();
}

render();
