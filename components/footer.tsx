import { Mail, Phone, Facebook, Globe, Code } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {/* Delivery Service Info */}
          <div>
            <h3 className="text-2xl font-bold mb-4 text-foreground">Livraison Moto Rapide</h3>
            <p className="text-muted-foreground mb-4">Service de livraison professionnel avec moto VMAX 200</p>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Phone className="w-4 h-4 text-primary" />
                <span>+213 770 97 21 78 / +213 554 99 12 27</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <span className="text-primary">📍</span>
                <span>Sidi Bel Abbes, Algeria</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Facebook className="w-4 h-4 text-primary" />
                <a 
                  href="https://www.facebook.com/elamine.bendaho.1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors"
                >
                  facebook.com/elamine.bendaho.1
                </a>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Globe className="w-4 h-4 text-primary" />
                <a 
                  href="https://amine-bendahou-delevry.netlify.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors"
                >
                  amine-bendahou-delevry.netlify.app
                </a>
              </div>
            </div>
          </div>

          {/* Website Creator Info */}
          <div className="md:text-right">
            <h4 className="text-lg font-semibold mb-4 text-foreground">Développé par</h4>
            <div className="space-y-2">
              <p className="text-muted-foreground font-semibold">Bousahla Ahmed Abdelghani</p>
              <div className="flex md:justify-end gap-4 text-sm text-muted-foreground">
                <a
                  href="https://wa.me/213674473811"
                  className="flex items-center gap-1 hover:text-primary transition-colors"
                >
                  <Phone className="w-3 h-3" />
                  +213 674 47 38 11
                </a>
              </div>
              <div className="flex md:justify-end gap-4 text-sm">
                <a
                  href="mailto:ahmedbousahla@gmail.com"
                  className="flex items-center gap-1 text-muted-foreground hover:text-primary transition-colors"
                >
                  <Mail className="w-3 h-3" />
                  ahmedbousahla@gmail.com
                </a>
              </div>
              <div className="flex md:justify-end gap-4 text-sm">
                <a
                  href="https://facebook.com/ahmedbsl"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-muted-foreground hover:text-primary transition-colors"
                >
                  <Facebook className="w-3 h-3" />
                  ahmedbsl
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Livraison Moto Rapide. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  )
}
