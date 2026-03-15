import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { QueryProvider } from '@/shared/providers'
import { Header } from '@/widgets/header'

const inter = Inter({
	variable: '--font-inter',
	subsets: ['latin'],
})

export const metadata: Metadata = {
	title: 'Million Miles test-task',
}

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode
}>) {
	return (
		<html lang='en'>
			<body className={`${inter.variable} font-sans antialiased`}>
				<QueryProvider>
					<div className='min-h-screen bg-gray-50'>
						<Header />
						{children}
					</div>
				</QueryProvider>
			</body>
		</html>
	)
}
