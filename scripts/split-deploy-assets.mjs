import { access, mkdir, rename, rm } from 'node:fs/promises'
import { constants } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

// Windows 下 URL.pathname 是 "/C:/..." 会被 resolve 拼成 "C:\C:\..." — 必须用 fileURLToPath
const projectRoot = resolve(fileURLToPath(new URL('..', import.meta.url)))
const distRoot = resolve(projectRoot, 'dist')
const assetsRoot = resolve(projectRoot, 'deploy-assets')
const splitDirectories = ['media', 'geojson']

await rm(assetsRoot, { recursive: true, force: true })
await mkdir(assetsRoot, { recursive: true })

for (const directory of splitDirectories) {
  const source = resolve(distRoot, directory)
  const target = resolve(assetsRoot, directory)

  try {
    await access(source, constants.F_OK)
    await rename(source, target)
  } catch (error) {
    if (error.code !== 'ENOENT') throw error
  }
}

console.log('Large on-demand assets moved to deploy-assets/{media,geojson}')
