# todoCloud Chrome Extension

Manifest V3 popup for quick todo access. Storage is **isolated** from the web app (`chrome.storage.local`, not IndexedDB).

## Load in Chrome

```bash
cd extension
npm install
npm run build
```

1. Open `chrome://extensions`
2. Enable **Developer mode**
3. **Load unpacked** → select `extension/dist`

## Develop

```bash
npm run dev   # vite build --watch
```

Reload the extension in Chrome after changes.

Optional web app link override:

```bash
VITE_WEB_APP_URL=https://your-deploy.vercel.app npm run build
```

Default: `http://localhost:3000`

## Permissions

| Permission | Why |
| ---------- | --- |
| `storage` | Persist todos in `chrome.storage.local` |

No other permissions. “Open Web App” uses a normal link (`target="_blank"`), so `tabs` is not required.

## Sync later

Both web and extension implement `TodoRepository` from `shared/`. Future cloud sync = add `ApiTodoRepository` and choose the adapter per surface—no IndexedDB sharing between extension and site.
