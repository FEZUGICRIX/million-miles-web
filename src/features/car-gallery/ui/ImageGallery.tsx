'use client'

import { useState } from 'react'
import { ImageIcon } from 'lucide-react'

interface ImageGalleryProps {
	images: string[]
	alt: string
}

export function ImageGallery({ images, alt }: ImageGalleryProps) {
	const [selectedIndex, setSelectedIndex] = useState(0)

	if (!images || images.length === 0) {
		return (
			<div className='flex aspect-video w-full items-center justify-center rounded-lg bg-gray-100'>
				<ImageIcon className='h-24 w-24 text-gray-400' />
			</div>
		)
	}

	const currentImage = images[selectedIndex]

	return (
		<div className='space-y-4'>
			{/* Main image */}
			<div className='relative aspect-video w-full overflow-hidden rounded-lg bg-gray-100'>
				<img
					src={currentImage}
					alt={alt}
					className='object-cover'
					sizes='(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 800px '
				/>
			</div>

			{/* Thumbnails */}
			{images.length > 1 && (
				<div className='grid grid-cols-4 gap-2 sm:grid-cols-6 md:grid-cols-4 lg:grid-cols-6'>
					{images.map((image, index) => (
						<button
							key={index}
							onClick={() => setSelectedIndex(index)}
							className={`relative aspect-video overflow-hidden rounded-md border-2 transition-all ${
								index === selectedIndex
									? 'border-blue-500 ring-2 ring-blue-200'
									: 'border-gray-200 hover:border-gray-300'
							}`}
						>
							<img
								src={image}
								alt={`${alt} thumbnail ${index + 1}`}
								className='object-cover'
								sizes='150px'
							/>
						</button>
					))}
				</div>
			)}
		</div>
	)
}
