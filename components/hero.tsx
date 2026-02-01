"use client"

import { useEffect, useState } from "react"
import { Phone } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Hero() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-background to-muted">
      {/* Animated background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_70%,transparent_110%)]" />

      <div className="container px-4 py-20 relative z-10">
        <div
          className={`text-center space-y-8 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          {/* Location badge */}
          <div className="inline-block">
            <div className="px-6 py-2 rounded-full bg-primary/20 border border-primary/30 backdrop-blur-sm">
              <span className="text-primary font-semibold text-sm md:text-base">Sidi Bel Abbes</span>
            </div>
          </div>

          {/* Main heading */}
          <div className="space-y-4">
            <h1 className="text-4xl md:text-7xl lg:text-8xl font-bold tracking-tight text-balance">
              <span className="block text-foreground">LIVRAISON MOTO</span>
              <span className="block text-primary animate-pulse-glow">RAPIDE</span>
            </h1>
            <p className="text-2xl md:text-4xl font-semibold text-muted-foreground">et confiance Total</p>
          </div>

          {/* Description */}
          <div className="max-w-2xl mx-auto space-y-4">
            <p className="text-lg md:text-xl text-muted-foreground">Toute la région de Sidi Bel Abbes</p>
            <div className="inline-flex items-center gap-2 px-6 py-3 bg-accent/20 rounded-full border border-accent/30">
              <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />
              <span className="text-accent font-bold text-xl">24/7</span>
            </div>
            <p className="text-lg text-muted-foreground">[Tous les Domaines]</p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
            <a href="https://wa.me/213770972178">
              <Button
                size="lg"
                className="w-full sm:w-auto text-lg px-8 py-6 bg-primary hover:bg-primary/90 text-primary-foreground group"
              >
                <Phone className="mr-2 h-5 w-5 group-hover:animate-bounce" />
                +213 770 97 21 78
              </Button>
            </a>
            <a href="https://wa.me/213554991227">
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto text-lg px-8 py-6 border-primary/50 hover:bg-primary/10 text-foreground group bg-transparent"
              >
                <Phone className="mr-2 h-5 w-5 group-hover:animate-bounce" />
                +213 554 99 12 27
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
