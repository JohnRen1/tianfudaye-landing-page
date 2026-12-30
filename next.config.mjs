import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { getLanAddresses } from './scripts/lan-addresses.mjs'

const projectDir = path.dirname(fileURLToPath(import.meta.url))

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  turbopack: {
    root: projectDir,
  },
  // 手机通过局域网访问 Next dev 时，允许 HMR 与客户端资源完成 hydration。
  allowedDevOrigins: [...getLanAddresses(), 'localhost', '127.0.0.1'],
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // /bitpie、/fengniao 是 public 下的静态目录，Next 不会自动给目录做 index 解析，
  // 这里补跳转，让短链接可用（PWA 的 scope 分别是 /bitpie/ 与 /fengniao/）
  async redirects() {
    return [
      { source: '/bitpie', destination: '/bitpie/index.html?embed=1', permanent: false },
      { source: '/bitpie/', destination: '/bitpie/index.html?embed=1', permanent: false },
      { source: '/fengniao', destination: '/fengniao/index.html', permanent: false },
      { source: '/fengniao/', destination: '/fengniao/index.html', permanent: false },
    ]
  },
  async headers() {
    return [
      {
        source: '/daily-quiz',
        headers: [{ key: 'Cache-Control', value: 'no-store, max-age=0' }],
      },
      {
        source: '/consultation-submit',
        headers: [{ key: 'Cache-Control', value: 'no-store, max-age=0' }],
      },
    ]
  },
}

export default nextConfig
