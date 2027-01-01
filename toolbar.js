const api = globalThis.browser || chrome;
api.action.onClicked.addListener(async tab => {
  try {
    const enabled = await api.tabs.sendMessage(tab.id, "toggleViewer");
    await api.action.setBadgeText({tabId:tab.id, text:enabled ? "" : "OFF"});
  } catch {
    // No content script outside Facebook or on tabs opened before installation.
  }
});

