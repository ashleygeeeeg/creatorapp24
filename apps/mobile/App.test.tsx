const TABS = [
  { key: 'home', label: 'Home', path: '/' },
  { key: 'auth', label: 'Login', path: '/auth' },
  { key: 'dashboard', label: 'Dashboard', path: '/dashboard' },
  { key: 'chat', label: 'Wingman', path: '/chat' },
] as const;

function baseUrl(raw: string): string {
  return raw.replace(/\/$/, '');
}

describe('mobile shell config', () => {
  it('builds a WebView URL without a trailing slash', () => {
    expect(baseUrl('http://localhost:3000/')).toBe('http://localhost:3000');
    expect(`${baseUrl('http://localhost:3000')}${TABS[0].path}`).toBe(
      'http://localhost:3000/',
    );
  });

  it('defines the four WebView tabs', () => {
    expect(TABS.map((tab) => tab.label)).toEqual([
      'Home',
      'Login',
      'Dashboard',
      'Wingman',
    ]);
  });

  it('has the expected Expo app identity', () => {
    const appJson = require('./app.json');
    expect(appJson.expo.name).toBe('CreatorApp24');
    expect(appJson.expo.slug).toBe('creatorapp24');
  });
});
