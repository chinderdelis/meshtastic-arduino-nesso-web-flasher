import { existsSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { getNessoFirmwareBase, NESSO_FIRMWARES, NESSO_RELEASES } from './customFirmware'

describe('Nesso N1 firmware list', () => {
  it('offers the newest build first', () => {
    expect(NESSO_FIRMWARES.map(f => f.id)).toEqual(['v2.8.4-nesso.1', 'v2.8.3-nesso.1'])
  })

  it('routes every listed build to its own complete directory', () => {
    for (const { version } of NESSO_RELEASES) {
      expect(getNessoFirmwareBase(`v${version}`)).toBe(`/firmware/${version}`)
      const dir = `public/firmware/${version}`
      for (const file of [
        `firmware-${version}.json`,
        `firmware-arduino-nesso-n1-${version}.mt.json`,
        `firmware-arduino-nesso-n1-${version}.bin`,
        `firmware-arduino-nesso-n1-${version}.factory.bin`,
        `littlefs-arduino-nesso-n1-${version}.bin`,
        'release_notes.md',
      ]) expect(existsSync(`${dir}/${file}`), `${dir}/${file}`).toBe(true)
    }
  })

  it('leaves other versions to the upstream routing', () => {
    expect(getNessoFirmwareBase('v2.8.4.518d1da')).toBeUndefined()
  })
})
