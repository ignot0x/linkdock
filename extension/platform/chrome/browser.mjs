export const ext = globalThis.browser ?? globalThis.chrome;
export const browserName = 'Chrome';
export const nativeSync = true;
export const nativeFavicons = true;
// Chrome marks the bar with folderType; older versions only use the fixed ID '1'.
export function findToolbar(root) {
  const bars = root.children.filter(node => node.folderType === 'bookmarks-bar' && !node.unmodifiable);
  if (bars.length === 1) return bars[0];
  if (bars.length) return null;
  return root.children.find(node => node.id === '1' && !node.url && !node.unmodifiable) ?? null;
}
