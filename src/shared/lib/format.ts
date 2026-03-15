export function formatCurrency(amount: number, currency: string = 'CNY'): string {
	return new Intl.NumberFormat('en-US', {
		style: 'currency',
		currency,
		minimumFractionDigits: 0,
		maximumFractionDigits: 0,
	}).format(amount)
}

export function formatNumber(value: number): string {
	return new Intl.NumberFormat('en-US').format(value)
}

export function formatSpecKey(key: string): string {
	return key
		.split('_')
		.map((word) => word.charAt(0).toUpperCase() + word.slice(1))
		.join(' ')
}
