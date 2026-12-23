const output = document.getElementById('output');
const format = (r) =>
  `Naive Bayes: ${r.naive_bayes} (phishing ${r.probability}%)\n\n` +
  `Analisis LLM: ${r.llm}\n\nStatus: ${r.blocked ? 'DIBLOKIR' : 'DIIZINKAN'}`;

// show last url result
chrome.storage.session.get('last').then(({ last }) => {
  if (last) output.textContent = `${last.url}\n\n${format(last)}`;
});

// check opened email
document.getElementById('check').addEventListener('click', async () => {
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    const email = await chrome.tabs.sendMessage(tab.id, { action: 'read' });
    if (!email.body) return output.textContent = 'Buka satu email dulu.';

    output.textContent = 'Memeriksa...';
    const response = await fetch('http://127.0.0.1:5000/check_email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(email)
    });
    const result = await response.json();
    output.textContent = format(result);
    if (result.blocked) chrome.tabs.sendMessage(tab.id, { action: 'block' });
  } catch (error) {
    output.textContent = 'Gagal. Refresh Gmail dan pastikan app.py sudah jalan.';
  }
});
