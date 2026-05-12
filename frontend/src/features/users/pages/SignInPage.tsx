import { Link } from 'react-router-dom';
import { SignInForm } from '../components/SignInForm';

export function SignInPage() {
    return (
        <div className="min-h-dvh bg-surface flex flex-col">
            <main className="flex-1 flex flex-col items-center justify-center p-4">
                <div className="w-full max-w-md">
                    <div className="text-center mb-8">
                        <Link to="/" className="font-serif text-headline-md font-semibold">
                            <span className="text-primary">Cinema</span><span className="text-zinc-700">Hub</span>
                        </Link>
                    </div>

                    <div className="bg-surface-container-lowest rounded-2xl cinematic-shadow border border-outline-variant p-8 md:p-10">
                        <SignInForm />
                    </div>

                </div>
            </main>
        </div>
    );
}
