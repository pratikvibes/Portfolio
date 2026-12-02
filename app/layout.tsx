import './globals.css'
import type {Metadata,Viewport} from 'next'
export const metadata:Metadata={title:'Eyes in the Foliage — Portfolio',description:'Scroll portfolio'}
export const viewport:Viewport={width:'device-width',initialScale:1,viewportFit:'cover'}
export default function RootLayout({children}:{children:React.ReactNode}){
 return(<html lang="en"><head>
  <link rel="preload" as="image" href="/img/bird.webp" fetchPriority="high"/><link rel="preload" as="image" href="/img/sheet.jpg"/>
  <link rel="preconnect" href="https://fonts.googleapis.com"/><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin=""/>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600&family=IBM+Plex+Mono&family=Cinzel+Decorative:wght@700&display=swap" rel="stylesheet"/>
 </head><body>{children}</body></html>)}