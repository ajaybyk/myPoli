const { getDefaultConfig } = require('expo/metro-config'); // Use Expo's config helper

const config = getDefaultConfig(__dirname);

config.resolver.sourceExts.push('geojson'); // Add .geojson as a recognized extension

module.exports = config;