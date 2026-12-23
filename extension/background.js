const api = globalThis.browser ?? globalThis.chrome;

async function isEnabled() {
  const { enabled = true } = await api.storage.local.get("enabled");
  return enabled;
}

async function showState() {
  const enabled = await isEnabled();
  await api.action.setBadgeText({ text: enabled ? "" : "off" });
  await api.action.setTitle({
    title: enabled ? "Slop Sans is on. Click to turn off." : "Slop Sans is off. Click to turn on.",
  });
}

// One switch for every tab. Open pages pick the change up from storage, no reload needed.
api.action.onClicked.addListener(async () => {
  await api.storage.local.set({ enabled: !(await isEnabled()) });
});

api.storage.onChanged.addListener(showState);
api.runtime.onInstalled.addListener(showState);
api.runtime.onStartup.addListener(showState);
