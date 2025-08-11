import { Outfit, Ovo, Neuton } from "next/font/google"
import "./globals.css"

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
})

const ovo = Ovo({
  subsets: ["latin"],
  weight: ["400"],
})
const neuton = Neuton({
  subsets: ["latin"],
  weight: ["400"],
})

export const metadata = {
  title: "Portfolio - Ajay Vishwakarma",
  description: "",
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${outfit.variable} ${ovo.variable} antialiased leading-8 overflow-x-hidden dark:bg-darkTheme dark:text-white`}
      >
        {children}
      </body>
    </html>
  )
}
