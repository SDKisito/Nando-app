const { getDefaultConfig } = require('@expo/metro-config');
const config = getDefaultConfig(__dirname);

config.resolver = {
  ...config.resolver,
  sourceExts: [...config.resolver.sourceExts, 'mjs'],
  extraNodeModules: {
    '@radix-ui/react-slot': require.resolve('@radix-ui/react-slot'),
  },
};

module.exports = config;