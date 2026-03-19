import { useEffect, useState } from 'react'

const INITIAL_TRAFFIC: IMihomoTrafficInfo = { up: 0, down: 0 }

export function useLiveTraffic(): IMihomoTrafficInfo {
  const [traffic, setTraffic] = useState<IMihomoTrafficInfo>(INITIAL_TRAFFIC)

  useEffect(() => {
    const handleTraffic = (_event: unknown, payload: unknown): void => {
      const nextTraffic = payload as IMihomoTrafficInfo | undefined
      if (!nextTraffic) return
      setTraffic(nextTraffic)
    }

    window.electron.ipcRenderer.on('mihomoTraffic', handleTraffic)
    return (): void => {
      window.electron.ipcRenderer.removeListener('mihomoTraffic', handleTraffic)
    }
  }, [])

  return traffic
}
