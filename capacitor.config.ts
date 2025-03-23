import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.mycompany.myapp',
  appName: 'MyApp',
  webDir: '.next',
  server: {
    url: 'http://192.168.131.170:3000', // Useful for live reloading during development
    cleartext: true
  }
};

export default config;
