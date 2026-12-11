import '@fontsource/caveat/latin-500.css'
import BallCanvas from './ui/BallCanvas'
import { Avatar, AvatarImage } from './ui/avatar'
import me from "../../../data/me.jpg"
const ballColor = '#E53935'

export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate min-h-100 overflow-hidden border-b border-border bg-background">
      <BallCanvas color={ballColor} className="absolute inset-0 h-full w-full" />
      <div className="pointer-events-none relative mx-auto flex min-h-100 max-w-5xl flex-col-reverse items-center justify-center gap-5 px-6 py-8 text-center md:flex-row md:justify-between md:gap-12 md:px-12 md:text-left">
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
            <Avatar className={"w-42 h-42"}>
              <AvatarImage src={me} className={"scale-100"}/>
            </Avatar>
      </div>
    </section>
  )
}
