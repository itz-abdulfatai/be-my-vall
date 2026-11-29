import Link from "next/link";
import { auth } from "@/lib/auth/auth";
import { redirect } from "next/navigation";

export default async function Home() {
  const session = await auth();
  
  if (session?.user) {
    redirect("/create");
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 to-white">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="text-2xl">💕</span>
            <span className="text-xl font-bold text-gray-900">Be My Val</span>
          </div>
          <div className="flex gap-3">
            <Link
              href="/login"
              className="px-4 py-2 text-gray-700 hover:text-gray-900 font-medium transition-colors"
            >
              Log In
            </Link>
            <Link
              href="/signup"
              className="px-4 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600 font-medium transition-colors"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Make Them Say Yes 💖
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Create playful Valentine&apos;s invitations with a twist - the &quot;No&quot; button runs away! 
            Track every attempt and celebrate when they finally say yes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/signup"
              className="px-8 py-4 bg-pink-500 text-white text-lg font-semibold rounded-lg hover:bg-pink-600 transition-colors shadow-lg hover:shadow-xl"
            >
              Create Your Invitation
            </Link>
            <Link
              href="#how-it-works"
              className="px-8 py-4 bg-white text-gray-700 text-lg font-semibold rounded-lg hover:bg-gray-50 transition-colors border-2 border-gray-200"
            >
              See How It Works
            </Link>
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-12">
            Why Be My Val?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="text-5xl mb-4">🎯</div>
              <h3 className="text-xl font-semibold mb-3">Playful & Fun</h3>
              <p className="text-gray-600">
                The &quot;No&quot; button moves away on hover or tap, making it impossible to refuse. 
                It&apos;s charming, not pushy.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="text-5xl mb-4">📊</div>
              <h3 className="text-xl font-semibold mb-3">Track Everything</h3>
              <p className="text-gray-600">
                See how many times they tried to say no, when they finally said yes, 
                and get instant notifications.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="text-5xl mb-4">🎨</div>
              <h3 className="text-xl font-semibold mb-3">Personalize It</h3>
              <p className="text-gray-600">
                Choose from beautiful color themes, write your own message, 
                and make it uniquely yours.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-16 sm:py-20 bg-gradient-to-b from-pink-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-12">
            Simple as 1-2-3
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-white p-8 rounded-xl shadow-md">
              <div className="w-12 h-12 bg-pink-500 text-white rounded-full flex items-center justify-center text-xl font-bold mb-4">
                1
              </div>
              <h3 className="text-xl font-semibold mb-3">Create</h3>
              <p className="text-gray-600">
                Sign up and create your invitation in under 2 minutes. 
                Add their name, your message, and pick a theme.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-md">
              <div className="w-12 h-12 bg-pink-500 text-white rounded-full flex items-center justify-center text-xl font-bold mb-4">
                2
              </div>
              <h3 className="text-xl font-semibold mb-3">Share</h3>
              <p className="text-gray-600">
                Get a unique link to share via text, email, or social media. 
                They click and see your invitation.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-md">
              <div className="w-12 h-12 bg-pink-500 text-white rounded-full flex items-center justify-center text-xl font-bold mb-4">
                3
              </div>
              <h3 className="text-xl font-semibold mb-3">Celebrate</h3>
              <p className="text-gray-600">
                Watch them try to click &quot;No&quot; and fail. Get notified instantly 
                when they say yes!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-12">
            Love Stories
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-pink-50 p-6 rounded-xl">
              <div className="flex items-center gap-1 mb-3">
                <span className="text-yellow-400">⭐⭐⭐⭐⭐</span>
              </div>
              <p className="text-gray-700 mb-4">
                &quot;She tried to say no 12 times before giving up! We both laughed so hard. 
                Best Valentine&apos;s ever.&quot;
              </p>
              <p className="font-semibold text-gray-900">- Alex M.</p>
            </div>
            <div className="bg-pink-50 p-6 rounded-xl">
              <div className="flex items-center gap-1 mb-3">
                <span className="text-yellow-400">⭐⭐⭐⭐⭐</span>
              </div>
              <p className="text-gray-700 mb-4">
                &quot;Such a creative way to ask! The tracking feature showed me exactly 
                when he saw it. So fun!&quot;
              </p>
              <p className="font-semibold text-gray-900">- Sarah K.</p>
            </div>
            <div className="bg-pink-50 p-6 rounded-xl">
              <div className="flex items-center gap-1 mb-3">
                <span className="text-yellow-400">⭐⭐⭐⭐⭐</span>
              </div>
              <p className="text-gray-700 mb-4">
                &quot;I was skeptical but this actually worked! She said yes after 
                chasing the button around. 10/10&quot;
              </p>
              <p className="font-semibold text-gray-900">- Mike R.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-gradient-to-r from-pink-500 to-pink-600 py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Ready to Make Your Move?
          </h2>
          <p className="text-xl text-pink-100 mb-8">
            Join thousands creating unforgettable Valentine&apos;s moments
          </p>
          <Link
            href="/signup"
            className="inline-block px-8 py-4 bg-white text-pink-600 text-lg font-semibold rounded-lg hover:bg-pink-50 transition-colors shadow-lg hover:shadow-xl"
          >
            Create Free Invitation
          </Link>
          <p className="mt-4 text-pink-100 text-sm">
            No credit card required • Takes 2 minutes • Free forever
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-2xl">💕</span>
                <span className="text-xl font-bold text-white">Be My Val</span>
              </div>
              <p className="text-sm">
                Making Valentine&apos;s Day proposals fun and memorable since 2024.
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/signup" className="hover:text-white transition-colors">Create Invitation</Link></li>
                <li><Link href="#how-it-works" className="hover:text-white transition-colors">How It Works</Link></li>
                <li><Link href="/login" className="hover:text-white transition-colors">Log In</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
            <p>&copy; 2024 Be My Val. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
