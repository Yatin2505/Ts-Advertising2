import { Sparkles, TrendingUp } from 'lucide-react'

import { hero, featuresPage } from '../content'
import { Badge } from './Badge'
import { CountUp } from './CountUp'
import { Sparkline } from './Sparkline'

/*
  Hero art for the agency: a white "campaign reach" card, a social post card
  and an "ads live" card. All drawn with CSS and SVG, no photos needed.
*/

export function ReachCard() {
  const a = hero.account
  return (
    <div className="w-full overflow-hidden rounded-[24px] bg-white p-[2px] text-ink shadow-[0_30px_70px_-30px_rgb(92_84_228/0.55)]">
      <div className="flex items-center gap-[14px] rounded-t-[22px] bg-[linear-gradient(180deg,#efedff,#e6e3ff)] px-[16px] pt-[16px] pb-[17px]">
        <span className="grid size-12 shrink-0 place-items-center rounded-[13px] bg-white p-[6px] shadow-[inset_0_1px_0_rgb(255_255_255/0.6)]">
          <img src="/ts-advertising-mark.png" alt="" className="h-full w-full object-contain" aria-hidden />
        </span>
        <div className="leading-tight">
          <div className="font-display text-[19px] font-semibold tracking-[-0.03em]">{a.name}</div>
          <div className="mt-[3px] text-[15px] tracking-[-0.02em] text-ink-muted">{a.label}</div>
        </div>
      </div>
      <div className="flex items-end justify-between px-[16px] pt-[11px] pb-[16px]">
        <div>
          <div className="text-[13px] text-[#6b6b75]">{a.balanceLabel}</div>
          <div className="mt-[3px] flex items-center gap-[6px]">
            <CountUp
              value={a.balance}
              prefix={a.prefix}
              suffix={a.suffix}
              duration={2.2}
              delay={0.7}
              className="font-display text-[26px] font-semibold tracking-[-0.02em] tabular"
            />
            <span className="rounded-[6px] bg-up-soft px-[5px] py-[2px] text-[13px] font-medium tracking-[-0.02em] text-[#157a39]">{a.change}</span>
          </div>
        </div>
        <Sparkline points={a.spark} width={96} height={42} className="mb-[2px] h-[42px] w-[96px]" delay={1} />
      </div>
      <div className="grid grid-cols-2 divide-x divide-black/[0.06] border-t border-black/[0.06] text-ink">
        <div className="px-[16px] py-[11px]">
          <div className="text-[12px] text-[#6b6b75]">Cost per lead</div>
          <div className="mt-0.5 font-display text-[17px] font-semibold tabular">$1.20</div>
        </div>
        <div className="px-[16px] py-[11px]">
          <div className="text-[12px] text-[#6b6b75]">People reached</div>
          <div className="mt-0.5 font-display text-[17px] font-semibold tabular">48,200</div>
        </div>
      </div>
    </div>
  )
}

export function SocialCard() {
  const post = featuresPage.mocks.social.posts[0]
  return (
    <div className="w-full overflow-hidden rounded-[24px] bg-[linear-gradient(160deg,#6a62f5_0%,#4a41cf_55%,#2c2490_100%)] p-3 text-white shadow-[0_40px_80px_-30px_rgb(0_0_0/0.9),0_0_0_1px_rgb(255_255_255/0.08)]">
      <div className="flex items-center gap-2.5 px-1 pt-1 pb-3">
        <span className="grid size-9 place-items-center overflow-hidden rounded-full bg-white p-[4px] round">
          <img src="/ts-advertising-mark.png" alt="" className="h-full w-full object-contain" aria-hidden />
        </span>
        <div className="leading-tight">
          <div className="text-[14px] font-medium">sunrise.cafe</div>
          <div className="text-[12px] text-white/70">Sponsored</div>
        </div>
        <Badge tone="glass" className="ml-auto">
          {post.tag}
        </Badge>
      </div>
      <div className="grid h-[190px] place-items-center rounded-[16px] px-4 text-center" style={{ background: `linear-gradient(150deg, ${post.color}, #14121c)` }}>
        <div>
          <Sparkles className="mx-auto size-7 text-white/70" aria-hidden />
          <div className="mt-3 font-display text-[24px] font-semibold leading-tight tracking-[-0.03em] text-balance">{post.title}</div>
        </div>
      </div>
      <div className="flex items-center gap-2 px-1 pt-3 pb-1 text-[13px] text-white/80">
        <span className="inline-flex items-center gap-1.5">
          <TrendingUp className="size-4" aria-hidden /> 1.2k {featuresPage.mocks.social.likes}
        </span>
        <span className="ml-auto text-white/60">Posted 2h ago</span>
      </div>
    </div>
  )
}

export function AdsCard() {
  const { bars, days } = featuresPage.mocks.ads
  const max = Math.max(...bars)
  return (
    <div className="depth relative w-full rounded-[24px] bg-surface p-5 text-white">
      <div className="flex items-center gap-2">
        <span className="relative grid size-2.5 place-items-center">
          <span className="absolute inline-flex size-2.5 animate-pulse-dot rounded-full bg-[#4ade80] round" />
          <span className="size-1.5 rounded-full bg-[#4ade80] round" />
        </span>
        <span className="text-[14px] font-medium">Ad is live</span>
        <Badge tone="up" size="sm" className="ml-auto">
          +38%
        </Badge>
      </div>
      <div className="mt-6 flex h-[120px] items-end gap-[6px]">
        {bars.map((h, i) => (
          <div key={i} className="flex flex-1 flex-col items-center gap-2">
            <div
              className={i === bars.length - 2 ? 'w-full rounded-t-[6px] bg-violet' : 'w-full rounded-t-[6px] bg-white/[0.12]'}
              style={{ height: `${(h / max) * 100}px` }}
            />
            <span className="text-[11px] text-faint">{days[i]}</span>
          </div>
        ))}
      </div>
      <div className="mt-4 border-t border-white/[0.08] pt-3 text-[13px] text-muted">
        Google · Instagram · Facebook
      </div>
    </div>
  )
}
