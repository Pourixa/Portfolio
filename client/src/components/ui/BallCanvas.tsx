import { useEffect, useRef, type MouseEvent } from 'react'
import { cn } from 'cn'
import { Ball } from './Ball'

function BallCanvas({ color, className }: { color: string; className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const ballRef = useRef<Ball | null>(null)

  function trackCursor(event: MouseEvent<HTMLCanvasElement>) {
    const bounds = event.currentTarget.getBoundingClientRect()
    ballRef.current?.setCursor({
      x: event.clientX - bounds.left,
      y: event.clientY - bounds.top,
    })
  }

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context) return

    const ball = new Ball(25, color)
    ballRef.current = ball
    let previousTime: number | undefined
    let frame: number

    const resize = () => {
      const { width, height } = canvas.getBoundingClientRect()
      const scale = window.devicePixelRatio || 1
      canvas.width = Math.round(width * scale)
      canvas.height = Math.round(height * scale)
      context.setTransform(scale, 0, 0, scale, 0, 0)
      ball.resize(width, height)
      ball.draw(context)
    }

    const animate = (now: number) => {
      if (previousTime !== undefined) {
        ball.advance((now - previousTime) / 1000)
        ball.draw(context)
      }
      previousTime = now
      frame = requestAnimationFrame(animate)
    }

    resize()
    window.addEventListener('resize', resize)
    frame = requestAnimationFrame(animate)
    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(frame)
      ballRef.current = null
    }
  }, [color])

  return (
    <canvas
      ref={canvasRef}
      onMouseEnter={trackCursor}
      onMouseMove={trackCursor}
      onMouseLeave={() => ballRef.current?.setCursor(null)}
      className={cn('block bg-white text-primary opacity-75 blur-sm dark:opacity-20', className ?? 'h-100 w-screen')}
      role="img"
      aria-label="A bouncing ball with a fading trail. Touch it with the cursor to give it a speed boost."
    />
  )
}

export default BallCanvas
