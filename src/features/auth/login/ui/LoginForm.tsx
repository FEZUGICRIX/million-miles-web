'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button, Input, Label, Alert, AlertDescription } from '@/shared/ui'
import { useLogin, loginSchema, type LoginFormData } from '../model'

export function LoginForm() {
	const { mutate: login, isPending, error } = useLogin()

	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm<LoginFormData>({
		resolver: zodResolver(loginSchema),
	})

	const onSubmit = (data: LoginFormData) => {
		console.log(data)
		login(data)
	}

	return (
		<form onSubmit={handleSubmit(onSubmit)} className='space-y-4'>
			<div className='space-y-2'>
				<Label htmlFor='username'>Username</Label>
				<Input
					id='username'
					type='text'
					placeholder='Enter your username'
					{...register('username')}
					aria-invalid={!!errors.username}
				/>
				{errors.username && <p className='text-sm text-destructive'>{errors.username.message}</p>}
			</div>

			<div className='space-y-2'>
				<Label htmlFor='password'>Password</Label>
				<Input
					id='password'
					type='password'
					placeholder='Enter your password'
					{...register('password')}
					aria-invalid={!!errors.password}
				/>
				{errors.password && <p className='text-sm text-destructive'>{errors.password.message}</p>}
			</div>

			{error && (
				<Alert variant='destructive'>
					<AlertDescription>
						{error instanceof Error ? error.message : 'Invalid credentials'}
					</AlertDescription>
				</Alert>
			)}

			<Button type='submit' disabled={isPending} className='w-full'>
				{isPending ? 'Logging in...' : 'Login'}
			</Button>
		</form>
	)
}
