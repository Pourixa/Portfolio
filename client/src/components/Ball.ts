type Point = { x: number; y: number }

export class Ball {
  radius: number
  color: string
  gravity = 980
  dragX = 0.1
  dragY = 0.01
  bounce = 0.86
  cursorBoost = 240
  startHeightRatio = 0.1
  trailColor = 'rgb(255 255 255 / 30%)'

  private x = 0
  private y = 0
  private vx = 190
  private vy = 0
  private width = 0
  private height = 0
  private cursor: Point | null = null
  private touchingCursor = false

  constructor(radius = 14, color = 'currentColor') {
    this.radius = radius
    this.color = color
  }

  private get visibleRadius() {
    return Math.max(0, Math.min(this.radius, this.width / 2, this.height / 2))
  }

  resize(width: number, height: number) {
    const firstLayout = this.width === 0 || this.height === 0
    this.width = width
    this.height = height
    const radius = this.visibleRadius
    this.x = Math.max(radius, Math.min(this.x, width - radius))
    const y = firstLayout ? height * this.startHeightRatio : this.y
    this.y = Math.max(radius, Math.min(y, height - radius))
  }

  setCursor(cursor: Point | null) {
    this.cursor = cursor
    this.checkCursor()
  }

  private checkCursor() {
    if (!this.cursor) {
      this.touchingCursor = false
      return
    }
    const dx = this.x - this.cursor.x
    const dy = this.y - this.cursor.y
    const distance = Math.hypot(dx, dy)
    const touching = distance <= this.visibleRadius
    if (touching && !this.touchingCursor) {
      const speed = Math.hypot(this.vx, this.vy) + this.cursorBoost
      this.vx = distance ? speed * dx / distance : 0
      this.vy = distance ? speed * dy / distance : -speed
    }
    this.touchingCursor = touching
  }

  advance(seconds: number) {
    const duration = Math.min(seconds, 0.05)
    const steps = Math.ceil(duration * 240)
    if (steps <= 0) return
    const dt = duration / steps
    const radius = this.visibleRadius
    for (let i = 0; i < steps; i++) {
      this.vx *= Math.exp(-this.dragX * dt)
      this.vy = (this.vy + this.gravity * dt) * Math.exp(-this.dragY * dt)
      this.x += this.vx * dt
      this.y += this.vy * dt
      if (this.x < radius || this.x > this.width - radius) {
        this.x = Math.max(radius, Math.min(this.x, this.width - radius))
        this.vx *= -this.bounce
      }
      if (this.y < radius || this.y > this.height - radius) {
        this.y = Math.max(radius, Math.min(this.y, this.height - radius))
        const resting = this.vy >= 0 && this.vy <= this.gravity * dt * 2
        this.vy = resting ? 0 : -this.vy * this.bounce
      }
      this.checkCursor()
    }
  }

  draw(context: CanvasRenderingContext2D) {
    context.fillStyle = this.trailColor
    context.fillRect(0, 0, this.width, this.height)
    context.beginPath()
    context.arc(this.x, this.y, this.visibleRadius, 0, 2 * Math.PI)
    context.fillStyle = this.color
    context.fill()
    context.strokeStyle = 'rgb(0 0 0 / 35%)'
    context.stroke()
  }
}
