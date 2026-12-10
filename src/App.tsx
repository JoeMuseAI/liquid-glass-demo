import { useState } from 'react'

import { GlassButton, GlassCard, GlassSlideToConfirm, GlassTabs } from './components/liquid-glass'
import { Checkbox } from './components/liquid-glass/controls/Checkbox'
import { RangeSlider } from './components/liquid-glass/controls/RangeSlider'
import { Switch } from './components/liquid-glass/controls/Switch'

const distance = { day: '8.4', week: '52.1', month: '214' } as const
type Range = keyof typeof distance

export default function App() {
  const [range, setRange] = useState<Range>('week')
  const [brightness, setBrightness] = useState(40)
  const [notifs, setNotifs] = useState(true)
  const [remember, setRemember] = useState(false)
  const [saved, setSaved] = useState(false)
  const [confirmed, setConfirmed] = useState(false)

  return (
    <div className="relative min-h-dvh">
      <img
        src={`${import.meta.env.BASE_URL}bg.webp`}
        alt=""
        className="fixed inset-0 h-full w-full object-cover"
      />
      <div className="relative mx-auto flex min-h-dvh w-full max-w-[430px] flex-col gap-5 px-5 py-9">
        <header>
          <h1 className="text-3xl font-semibold tracking-tight text-white [text-shadow:0_1px_12px_rgba(0,0,0,0.45)]">
            Liquid Glass
          </h1>
          <p className="mt-1 text-sm text-white/85 [text-shadow:0_1px_8px_rgba(0,0,0,0.5)]">
            Real glass. It bends the photo behind it.
          </p>
        </header>

        <div className="relative">
          <GlassCard className="p-6 text-white">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-lg font-medium">Northridge</p>
              <p className="text-sm text-white/75">Sunny and clear</p>
            </div>
            <p className="text-6xl font-light tracking-tight">76°</p>
          </div>
          <div className="mt-5 flex gap-5 text-sm text-white/85">
            <span>H: 78°</span>
            <span>L: 52°</span>
            <span>No rain today</span>
          </div>
          </GlassCard>
        </div>

        <GlassCard className="flex flex-col items-center gap-4 p-6 text-white">
          <p className="text-center">
            <span className="text-5xl font-semibold tracking-tight tabular-nums">{distance[range]}</span>
            <span className="ml-1.5 text-xl font-medium text-white/70">km</span>
          </p>
          <p className="-mt-2 text-sm text-white/75">Distance this {range}. Drag across the tabs.</p>
          <GlassTabs
            aria-label="Range"
            size="lg"
            value={range}
            onValueChange={(v) => setRange(v as Range)}
            options={[
              { value: 'day', label: 'Day' },
              { value: 'week', label: 'Week' },
              { value: 'month', label: 'Month' },
            ]}
          />
        </GlassCard>

        <GlassCard className="flex flex-col gap-6 p-6 text-white">
          <RangeSlider
            label="Brightness"
            theme="dark"
            value={brightness}
            onChange={setBrightness}
            startIcon="moon"
            endIcon="sun"
          />
          <Switch
            label="Notifications"
            description="Banners and sounds"
            theme="dark"
            checked={notifs}
            onChange={setNotifs}
          />
          <Checkbox
            label="Remember this device"
            theme="dark"
            shape="circle"
            checked={remember}
            onChange={setRemember}
          />
        </GlassCard>

        <div className="flex items-center justify-center gap-3">
          <GlassButton size="lg">Explore</GlassButton>
          <GlassButton
            size="lg"
            material="tinted"
            className="bg-blue-600 text-white"
            onClick={() =>
              new Promise<void>((resolve) =>
                setTimeout(() => {
                  setSaved(true)
                  resolve()
                }, 900),
              )
            }
          >
            {saved ? 'Saved' : 'Save'}
          </GlassButton>
        </div>
        <p className="-mt-2 text-center text-sm text-white/85 [text-shadow:0_1px_8px_rgba(0,0,0,0.5)]">
          Hold a button and pull it. It stretches like glass.
        </p>

        <GlassCard className="p-5">
          <GlassSlideToConfirm
            size="lg"
            successLabel="Confirmed"
            resetAfter={2800}
            onConfirm={() => setConfirmed(true)}
          >
            Slide to confirm
          </GlassSlideToConfirm>
        </GlassCard>
        <p className="-mt-2 text-center text-sm text-white/85 [text-shadow:0_1px_8px_rgba(0,0,0,0.5)]">
          {confirmed ? 'That is the deliberate one. No stray tap fires it.' : 'Drag the thumb all the way across.'}
        </p>

        <footer className="mt-auto pt-4 text-center text-xs text-white/70 [text-shadow:0_1px_8px_rgba(0,0,0,0.6)]">
          Built with Liquid Glass UI by bilalgursen (MIT). WebGL2 glass, no images faked.
        </footer>
      </div>
    </div>
  )
}
