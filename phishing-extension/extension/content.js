// read and block email in gmail
chrome.runtime.onMessage.addListener((message, sender, reply) => {
  const body = document.querySelector('div.a3s');

  if (message.action === 'read') {
    reply({
      sender: document.querySelector('span.gD')?.getAttribute('email') || '',
      subject: document.querySelector('h2.hP')?.innerText || '',
      body: body?.innerText || ''
    });
  }

  if (message.action === 'block' && body) {
    body.textContent = 'Email ini diblokir karena terindikasi phishing.';
    body.style.color = 'red';
  }
});
