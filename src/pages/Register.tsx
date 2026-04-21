import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Link } from 'react-router-dom';
import { useRegisterForm } from '../features/auth/hooks/useRegisterForm';
import { AlertCircle } from 'lucide-react';

const Register = () => {
  const { form, onSubmit, isLoading, error } = useRegisterForm();
  const { register, formState: { errors } } = form;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8 auth-bg -mt-16">
      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-lg border border-gray-100 relative z-10 mt-16">
        <div className="text-center space-y-2 mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">Create Account</h1>
          <p className="text-gray-500">Join OppLens to explore new opportunities</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-100 rounded-xl flex items-center gap-3 text-red-600 text-sm">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <p>{error}</p>
          </div>
        )}

        <form className="space-y-5" onSubmit={onSubmit}>
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="First Name"
              type="text"
              placeholder="John"
              error={errors.firstName?.message}
              {...register('firstName')}
            />
            <Input
              label="Last Name"
              type="text"
              placeholder="Doe"
              error={errors.lastName?.message}
              {...register('lastName')}
            />
          </div>
          <Input
            label="Email Address"
            type="email"
            placeholder="name@company.com"
            error={errors.email?.message}
            {...register('email')}
          />
          <Input
            label="Password"
            type="password"
            placeholder="••••••••"
            error={errors.password?.message}
            {...register('password')}
          />
          <Input
            label="Confirm Password"
            type="password"
            placeholder="••••••••"
            error={errors.confirmPassword?.message}
            {...register('confirmPassword')}
          />

          <div className="space-y-4 pt-2">
            <p className="text-xs text-gray-500 text-center leading-relaxed">
              By signing up, you agree to our{' '}
              <a href="#" className="font-semibold hover:text-indigo-600 underline underline-offset-4 transition-colors">Terms of Service</a> and{' '}
              <a href="#" className="font-semibold hover:text-indigo-600 underline underline-offset-4 transition-colors">Privacy Policy</a>.
            </p>
            <Button 
              className="w-full" 
              size="lg"
              isLoading={isLoading}
              type="submit"
            >
              Get Started
            </Button>
          </div>

          <div className="text-center text-sm text-gray-600 pt-2">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-indigo-600 hover:text-indigo-500 transition-colors">
              Sign in
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Register;
