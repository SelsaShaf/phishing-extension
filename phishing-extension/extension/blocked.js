const url = new URLSearchParams(location.search).get('url');
const show = (id, text) => document.getElementById(id).textContent = text;
show('url', url);

// send url to backend
async function check() {
  try {
    const response = await fetch('http://127.0.0.1:5000/check_url', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url })
    });
    const result = await response.json();
    show('nb', `Naive Bayes: ${result.naive_bayes} (phishing ${result.probability}%)`);
    show('llm', `Analisis LLM: ${result.llm}`);
    await chrome.storage.session.set({ last: { url, ...result } });

    if (result.blocked) {
      show('status', 'Status: DIBLOKIR');
      document.getElementById('status').style.color = 'red';
    } else {
      show('status', 'Status: DIIZINKAN, halaman dibuka dalam 4 detik');
      const { allowed = [] } = await chrome.storage.session.get('allowed');
      await chrome.storage.session.set({ allowed: [...allowed, url] });
      setTimeout(() => location.replace(url), 4000);
    }
  } catch (error) {
    show('status', 'Gagal terhubung ke backend. Pastikan app.py sudah jalan.');
  }
}

check();
