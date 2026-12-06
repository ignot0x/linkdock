export const ext = globalThis.browser ?? globalThis.chrome;
export const browserName = 'Firefox';
export const nativeSync = true;
// Firefox has no favicon endpoint for extensions; links use the neutral icon.
export const nativeFavicons = false;
// Firefox uses fixed GUIDs for its built-in roots; 'toolbar_____' is the bookmarks toolbar.
export function findToolbar(root) {
  return root.children.find(node => node.id === 'toolbar_____' && node.type !== 'separator' && !node.url) ?? null;
}
