import { auth } from '@/lib/auth/auth';
import { redirect } from 'next/navigation';
import InviteForm from '@/components/invitation/InviteForm';

export default async function CreateInvitePage() {
  const session = await auth();
  
  if (!session?.user) {
    redirect('/login');
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50 py-8 sm:py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-2">
            Create Your Valentine Invitation 💕
          </h1>
          <p className="text-sm sm:text-base text-gray-600">
            Send a playful invitation that they can't refuse!
          </p>
        </div>
        
        <div className="bg-white rounded-2xl shadow-xl p-4 sm:p-6 md:p-8">
          <InviteForm />
        </div>
      </div>
    </div>
  );
}
