import { UserRound } from 'lucide-react'
import '@fontsource/caveat/latin-500.css'
import BallCanvas from './ui/BallCanvas'

const ballColor = '#E53935'

export default function Hero({ portraitSrc }: { portraitSrc?: string }) {
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden border-b border-border bg-background">
      <BallCanvas color={ballColor} />
      <div className="pointer-events-none absolute inset-x-0 top-0 bottom-12 mx-auto flex max-w-5xl flex-col-reverse items-center justify-center gap-5 px-6 text-center md:bottom-0 md:flex-row md:justify-between md:gap-12 md:px-12 md:text-left">
        <div>
          <p className="mb-3 text-sm font-medium tracking-wide text-foreground">
            Welcome to my portfolio!
          </p>
          <h1 id="hero-title" className="text-balance text-5xl leading-none font-semibold tracking-tight sm:text-7xl">
            My name is <span style={{ color: ballColor }}>Pourya</span>
          </h1>
          <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-foreground/80 sm:text-lg">
            I’m a student at UHA interested in{' '}
            <span className="font-medium text-violet-700 dark:text-violet-300">AI</span>,{' '}
            <span className="font-medium text-sky-700 dark:text-sky-300">web development</span>,{' '}
            <span className="font-medium text-emerald-700 dark:text-emerald-300">game development</span>, and{' '}
            <span className="font-medium text-amber-800 dark:text-amber-300">optimization</span>.
          </p>
        </div>
        <div className="grid size-20 shrink-0 place-items-center overflow-hidden rounded-full border border-border bg-muted md:size-40">
          {portraitSrc ? (
            <img src={portraitSrc} alt="Pourya" className="size-full object-cover" />
          ) : (
            <UserRound aria-hidden="true" strokeWidth={1.25} className="size-1/2 text-muted-foreground" />
          )}
        </div>
      </div>
      <p className="pointer-events-none absolute right-5 bottom-3 -rotate-2 font-[Caveat,cursive] text-2xl leading-none font-medium text-foreground/80 md:right-8 md:bottom-5">
        You can play with the ball!
      </p>
    </section>
  )
}
