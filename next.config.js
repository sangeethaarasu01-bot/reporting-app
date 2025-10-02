// const { NextFederationPlugin } = require('@module-federation/nextjs-mf');
// /** @type {import('next').NextConfig} */
// const nextConfig = {
//   reactStrictMode: true,
//   webpack: (config, options) => {
//     const { isServer } = options;
//     config.experiments = { topLevelAwait: true };
//     config.plugins.push(
//       new NextFederationPlugin({
//         name: 'header',
//         remotes: {
//           orchestrator: `orchestrator@http://localhost:3001/_next/static/${isServer ? 'ssr' : 'chunks'}/remoteEntry.js`,
//           booking: `booking@http://localhost:3002/_next/static/${
//             isServer ? 'ssr' : 'chunks'
//           }/remoteEntry1.js`,

//            header: `header@http://localhost:3000/_next/static/${isServer ? 'ssr' : 'chunks'}/remoteEntry.js`,
//         },
//         filename: 'static/chunks/remoteEntry.js',
//         exposes: {
//           './nav': './src/components/Nav.tsx',
//           './pages': './src/pages/index.tsx'
//         },
//         shared: {
//           react: { singleton: true, requiredVersion: false },
//           'react-dom': { singleton: true, requiredVersion: false },
//         },
//       })
//     );
//     return config;
//   }
// }

// module.exports = nextConfig
const { NextFederationPlugin } = require('@module-federation/nextjs-mf');

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  webpack: (config, options) => {
    const { isServer } = options;

    // config.experiments = { topLevelAwait: true };
     config.experiments = {
      ...config.experiments,
      layers: true,
    };


    config.plugins.push(
      new NextFederationPlugin({
        name: 'header', // This app's name
        filename: 'static/chunks/remoteEntry.js', // Header's remote entry
        exposes: {
          './nav': './src/components/Nav.tsx',
          './pages': './src/pages/index.tsx',
        },
        shared: {
          react: { singleton: true, requiredVersion: false },
          'react-dom': { singleton: true, requiredVersion: false },
        },
      })
    );

    return config;
  },
};

module.exports = nextConfig;





