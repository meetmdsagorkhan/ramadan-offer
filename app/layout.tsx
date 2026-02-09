import './globals.css'

export const metadata = {
  title: 'Priyo Pay | Ramadan & Eid Special Offer',
  description: 'Zero conversion fee on USD to BDT wallet transfers during Ramadan & Eid celebration',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
