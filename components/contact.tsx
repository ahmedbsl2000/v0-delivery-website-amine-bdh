"use client"

import { useEffect, useRef, useState } from "react"
import { Phone, MapPin, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export function Contact() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto">
        <div
          className={`text-center mb-16 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">Contactez-nous</h2>
          <p className="text-xl text-muted-foreground">Nous sommes disponibles 24/7 pour vous servir</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <Card
            className={`p-6 text-center bg-card/50 backdrop-blur-sm border-border hover:border-primary/50 transition-all duration-500 hover:scale-105 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <Phone className="w-12 h-12 mx-auto mb-4 text-primary" />
            <h3 className="text-xl font-bold mb-4 text-card-foreground">Appelez-nous</h3>
            <div className="space-y-2">
              <a href="https://wa.me/213770972178">
                <Button
                  variant="outline"
                  className="w-full text-foreground hover:bg-primary/10 border-primary/30 bg-transparent"
                >
                  +213 770 97 21 78
                </Button>
              </a>
              <a href="https://wa.me/213554991227">
                <Button
                  variant="outline"
                  className="w-full text-foreground hover:bg-primary/10 border-primary/30 bg-transparent"
                >
                  +213 554 99 12 27
                </Button>
              </a>
            </div>
          </Card>

          <Card
            className={`p-6 text-center bg-card/50 backdrop-blur-sm border-border hover:border-primary/50 transition-all duration-500 hover:scale-105 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
            style={{ transitionDelay: "100ms" }}
          >
            <MapPin className="w-12 h-12 mx-auto mb-4 text-secondary" />
            <h3 className="text-xl font-bold mb-4 text-card-foreground">Notre Zone</h3>
            <p className="text-muted-foreground">
              Toute la région de
              <br />
              <span className="text-foreground font-semibold">Sidi Bel Abbes</span>
            </p>
          </Card>

          <Card
            className={`p-6 text-center bg-card/50 backdrop-blur-sm border-border hover:border-primary/50 transition-all duration-500 hover:scale-105 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
            style={{ transitionDelay: "200ms" }}
          >
            <Clock className="w-12 h-12 mx-auto mb-4 text-primary" />
            <h3 className="text-xl font-bold mb-4 text-card-foreground">Horaires</h3>
            <p className="text-2xl font-bold text-primary">24/7</p>
            <p className="text-muted-foreground">Disponible toute l'année</p>
          </Card>
        </div>
      </div>
    </section>
  )
}
