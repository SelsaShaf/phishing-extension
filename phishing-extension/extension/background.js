// trusted sites are not checked
const TRUSTED = ['127.0.0.1', 'localhost', 'mail.google.com', 'www.google.com',
  'colab.research.google.com', 'aistudio.google.com'];

// check url before page is opened
chrome.webNavigation.onBeforeNavigate.addListener(async (details) => {
  if (details.frameId !== 0 || !/^https?:/.test(details.url)) return;
  if (TRUSTED.includes(new URL(details.url).hostname)) return;

  const { allowed = [] } = await chrome.storage.session.get('allowed');
  if (allowed.includes(details.url)) return;

  const page = chrome.runtime.getURL('blocked.html');
  chrome.tabs.update(details.tabId, { url: page + '?url=' + encodeURIComponent(details.url) });
});
