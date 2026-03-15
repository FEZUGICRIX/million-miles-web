'use client'

import { useSearchParams, useRouter, usePathname } from 'next/navigation'
import { useCallback, useMemo, useTransition } from 'react'
import type { GetCarsQueryDto } from '@/entities/car'

const DEFAULT_PAGE = 1
const DEFAULT_LIMIT = 12

export function useFilters() {
	const router = useRouter()
	const pathname = usePathname()
	const searchParams = useSearchParams()
	const [isPending, startTransition] = useTransition()

	const filters = useMemo((): GetCarsQueryDto => {
		const getNum = (key: string) => {
			const val = searchParams.get(key)
			return val ? Number(val) : undefined
		}

		return {
			page: getNum('page') || DEFAULT_PAGE,
			limit: getNum('limit') || DEFAULT_LIMIT,
			minPrice: getNum('minPrice'),
			maxPrice: getNum('maxPrice'),
			sort: (searchParams.get('sort') as GetCarsQueryDto['sort']) || undefined,
		}
	}, [searchParams])

	const updateFilters = useCallback(
		(updates: Partial<GetCarsQueryDto>) => {
			const params = new URLSearchParams(searchParams.toString())

			if (!updates.page) {
				params.set('page', String(DEFAULT_PAGE))
			}

			Object.entries(updates).forEach(([key, value]) => {
				if (value == null ) {
					params.delete(key)
				} else {
					params.set(key, String(value))
				}
			})

			startTransition(() => {
				router.push(`${pathname}?${params.toString()}`, { scroll: false })
			})
		},
		[searchParams, pathname, router],
	)

	const resetFilters = useCallback(() => {
		startTransition(() => {
			router.push(pathname, { scroll: false })
		})
	}, [pathname, router])

	return {
		filters,
		updateFilters,
		resetFilters,
		isPending,
	}
}
