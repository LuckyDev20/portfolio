import { useEffect, useRef, useState } from 'react'

// Fait apparaître son contenu en douceur quand il entre dans l'écran.
// IntersectionObserver prévient le composant quand l'élément devient visible.
export default function Apparition({ children, delai = 0, as: Balise = 'div', className = '' }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observateur = new IntersectionObserver(
      ([entree]) => {
        if (entree.isIntersecting) {
          setVisible(true)
          observateur.disconnect() // l'animation ne se joue qu'une fois
        }
      },
      { threshold: 0.15 }, // déclenchée quand 15 % de l'élément est visible
    )

    observateur.observe(element)
    return () => observateur.disconnect()
  }, [])

  return (
    <Balise
      ref={ref}
      className={`apparition ${visible ? 'apparition--visible' : ''} ${className}`}
      style={{ transitionDelay: `${delai}ms` }}
    >
      {children}
    </Balise>
  )
}
