const config = {
  appId: 'fr.fpn.forcepublique',
  appName: 'FPN',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
  },
  ios: {
    contentInset: 'always',
  },
  android: {
    allowMixedContent: false,
  },
} as const;

export default config;
