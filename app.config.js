import 'tsx/cjs'

const IS_DEV = process.env.APP_VARIANT === 'development'

export default {
  expo: {
    name: IS_DEV ? 'ZooPatrol.dev' : 'ZooPatrol',
    slug: 'ZooPatrol',
    version: '1.0.0',
    orientation: 'portrait',
    icon: './assets/icon.png',
    userInterfaceStyle: 'light',
    ios: {
      supportsTablet: true,
      bundleIdentifier: IS_DEV ? 'ua.zoopatrol.dev' : 'ua.zoopatrol',
      infoPlist: {
        ITSAppUsesNonExemptEncryption: false,
      },
    },
    android: {
      adaptiveIcon: {
        backgroundColor: '#E6F4FE',
        foregroundImage: './assets/android-icon-foreground.png',
        backgroundImage: './assets/android-icon-background.png',
        monochromeImage: './assets/android-icon-monochrome.png',
      },
      predictiveBackGestureEnabled: false,
      package: IS_DEV ? 'ua.zoopatrol.dev' : 'ua.zoopatrol',
    },
    extra: {
      eas: {
        projectId: '7c14a8e5-f586-4263-8b49-936fc8813b29',
      },
    },
    web: {
      favicon: './assets/favicon.png',
    },
    plugins: [
      [
        'expo-dev-client',
        {
          addGeneratedScheme: IS_DEV,
        },
      ],
      ['./plugins/withAndroidSigning.ts'],
    ],
  },
}
