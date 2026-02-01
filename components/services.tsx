"use client"

import { useEffect, useRef, useState } from "react"
import { Zap, Shield, Clock, MapPin } from "lucide-react"
import { Card } from "@/components/ui/card"

const services = [
  {
    icon: Zap,
    title: "VMAX 200",
    description: "Moto haute performance pour des livraisons ultra-rapides",
    color: "text-primary",
  },
  {
    icon: Shield,
    title: "Confiance Totale",
    description: "Service fiable et sécurisé pour vos colis précieux",
    color: "text-secondary",
  },
  {
    icon: Clock,
    title: "Service 24/7",
    description: "Disponible à toute heure, jour et nuit",
    color: "text-primary",
  },
  {
    icon: MapPin,
    title: "Toute la Région",
    description: "Couverture complète de Sidi Bel Abbes et environs",
    color: "text-secondary",
  },
]

export function Services() {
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
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">Nos Services</h2>
          <p className="text-xl text-muted-foreground">Une livraison rapide et professionnelle</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <Card
              key={index}
              className={`p-6 bg-card/50 backdrop-blur-sm border-border hover:border-primary/50 transition-all duration-500 hover:scale-105 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <service.icon className={`w-12 h-12 mb-4 ${service.color}`} />
              <h3 className="text-xl font-bold mb-2 text-card-foreground">{service.title}</h3>
              <p className="text-muted-foreground">{service.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
