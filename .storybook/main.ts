import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
 stories: ['../stories/Docs.mdx', '../stories/**/*.stories.@(js|jsx|ts|tsx)'],
 addons: ['@storybook/addon-a11y', '@storybook/addon-docs'],
 framework: {
  name: '@storybook/react-vite',
  options: {},
 },
 typescript: {
  check: false,
  reactDocgen: false,
 },
 // Storybook loads vite.config.ts, whose dts plugin writes to dist/types. With the aliases of
 // Storybook, those files import React from a path that only exists in this checkout.
 viteFinal: (viteConfig) => ({
  ...viteConfig,
  plugins: viteConfig.plugins
   ?.flat()
   .filter((plugin) => !(plugin && 'name' in plugin && plugin.name === 'unplugin-dts')),
 }),
};

export default config;
