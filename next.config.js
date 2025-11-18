/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'dbizle.com', pathname: '/**' },
      { protocol: 'https', hostname: 'beta.dbizle.com', pathname: '/**' },
    ],
    domains: ['localhost'],
  },
  // i18n: {
  //   locales: ['en', 'ar'], 
  //   defaultLocale: 'en',         
  //   localeDetection: true,      
  // },
};

module.exports = nextConfig;
