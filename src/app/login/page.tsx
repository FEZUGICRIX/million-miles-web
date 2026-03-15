import { LoginForm } from '@/features/auth/login'

export default function LoginPage() {
	return (
		<div className='flex min-h-screen items-center justify-center bg-background mx-2'>
			<div className='w-full max-w-md space-y-6 rounded-lg border bg-card p-8 shadow-lg'>
				<div className='space-y-2 text-center'>
					<h1 className='text-3xl font-bold'>Welcome Back</h1>
					<p className='text-muted-foreground'>
						Enter your credentials to access your account (log:pass - admin:admin123)
					</p>
				</div>
				<LoginForm />
			</div>
		</div>
	)
}
