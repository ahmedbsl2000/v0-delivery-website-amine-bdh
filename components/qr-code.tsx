"use client"

import { useEffect, useRef, useState } from "react"
import { Card } from "@/components/ui/card"

export function QRCode() {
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

  // Website URL for the QR code
  const websiteUrl = "https://amine-bendahou-delevry.netlify.app/"
  const websiteQrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(websiteUrl)}&bgcolor=0a0a0a&color=ffffff&margin=20`

  // Facebook URL for the QR code
  const facebookUrl = "https://www.facebook.com/elamine.bendaho.1"
  const facebookQrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(facebookUrl)}&bgcolor=0a0a0a&color=ffffff&margin=20`

  return (
    <section ref={sectionRef} className="py-20 px-4 bg-background">
      <div className="container mx-auto">
        <div
          className={`max-w-4xl mx-auto text-center transition-all duration-1000 ${isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">Scannez pour nous contacter</h2>
          <p className="text-xl text-muted-foreground mb-12">
            Scannez ces QR codes avec votre téléphone pour accéder rapidement à notre site web ou notre page Facebook
          </p>

          <div className="grid md:grid-cols-2 gap-8 justify-items-center">
            {/* Website QR Code */}
            <Card className="p-8 bg-card/50 backdrop-blur-sm border-border hover:border-primary/50 transition-all duration-500 hover:scale-105 animate-float">
              <h3 className="text-xl font-semibold mb-4 text-foreground">Notre Site Web</h3>
              <a href={websiteUrl} target="_blank" rel="noopener noreferrer" className="block">
                <div className="bg-background p-6 rounded-lg cursor-pointer">
                  <img src={websiteQrCodeUrl || "/placeholder.svg"} alt="QR Code du site web" className="w-64 h-64 mx-auto" />
                </div>
              </a>
              <p className="mt-6 text-muted-foreground font-mono text-sm break-all">{websiteUrl}</p>
            </Card>

            {/* Facebook QR Code */}
            <Card className="p-8 bg-card/50 backdrop-blur-sm border-border hover:border-blue-500/50 transition-all duration-500 hover:scale-105 animate-float" style={{ animationDelay: "0.5s" }}>
              <h3 className="text-xl font-semibold mb-4 text-foreground">Notre Page Facebook</h3>
              <a href={facebookUrl} target="_blank" rel="noopener noreferrer" className="block">
                <div className="bg-background p-6 rounded-lg cursor-pointer">
                  <img src={facebookQrCodeUrl || "/placeholder.svg"} alt="QR Code Facebook" className="w-64 h-64 mx-auto" />
                </div>
              </a>
              <p className="mt-6 text-muted-foreground font-mono text-sm break-all">{facebookUrl}</p>
            </Card>
          </div>

          <div className="mt-8 space-y-4">
            <p className="text-muted-foreground">
              Partagez ces QR codes avec vos clients pour qu'ils puissent facilement nous contacter
            </p>
            <div className="flex flex-wrap gap-4 justify-center items-center">
              <a
                href="https://wa.me/213770972178"
                className="inline-flex items-center gap-2 px-6 py-3 bg-secondary/20 rounded-full border border-secondary/30 hover:bg-secondary/30 transition-colors"
              >
                <span className="text-secondary font-semibold">WhatsApp Direct</span>
              </a>
              <a
                href={facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-blue-500/20 rounded-full border border-blue-500/30 hover:bg-blue-500/30 transition-colors"
              >
                <span className="text-blue-400 font-semibold">Facebook</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
