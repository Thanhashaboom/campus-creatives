// /** @type {import('next').NextConfig} */
// const nextConfig = {
//   experimental: {
//     appDir: true,
//   },
//   images: {
//     domains: ['localhost'],
//   },
// }

// module.exports = nextConfig
/** @type {import('next').NextConfig} */
const nextConfig = {
  // Remove the experimental section since App Router is now stable
  images: {
    domains: ['localhost', 'thanhashaboom.pythonanywhere.com'],
  },
}

module.exports = nextConfig
