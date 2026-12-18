import { type ConfigPlugin, withAppBuildGradle } from 'expo/config-plugins'

const signingScript =
  'apply from: rootProject.file("../plugins/android-signing.gradle")'

const withAndroidSigning: ConfigPlugin = config =>
  withAppBuildGradle(config, config => {
    if (!config.modResults.contents.includes(signingScript)) {
      config.modResults.contents += `\n${signingScript}\n`
    }

    return config
  })

export default withAndroidSigning
