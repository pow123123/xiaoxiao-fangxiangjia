import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.xiaoxiaofangxiangjia.app',
  appName: '小小方向家',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
  },
  android: {
    adjustMarginsForEdgeToEdge: 'force',
    allowMixedContent: false,
    backgroundColor: '#F3FBF7',
  },
  plugins: {
    StatusBar: {
      overlaysWebView: false,
      style: 'LIGHT',
      backgroundColor: '#F3FBF7',
    },
  },
};

export default config;
