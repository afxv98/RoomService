import Navbar from '@/components/landing/Navbar';
import Footer from '@/components/landing/Footer';
import CTASection from '@/components/landing/CTASection';
import ScrollToTop from '@/components/ScrollToTop';

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <ScrollToTop />
      <Navbar />
      <div className="pt-32 pb-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold mb-6 font-playfair">About RoomService AI</h1>

          <div className="prose prose-lg max-w-none">
            <p className="text-xl text-gray-700 leading-relaxed mb-12">
              RoomService AI was created after six months of travelling across Europe and staying almost exclusively in 4- and 5-star hotels and resorts.
            </p>

            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              During that time, one pattern became impossible to ignore.
            </p>

            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              In hotel after hotel — across countries, languages, and brands — room service consistently failed to deliver the experience promised by luxury hospitality. Orders arrived incorrect. Ingredients were missed or misunderstood. Special requests were lost. Guests were left frustrated, and staff were clearly under pressure.
            </p>

            <p className="text-lg text-gray-700 leading-relaxed mb-12">
              In over 95% of stays, the issue wasn't effort or intent — it was <strong>communication</strong>.
            </p>

            <p className="text-lg text-gray-700 leading-relaxed mb-12">
              Language barriers during phone orders, combined with manual processes and busy service windows, created a gap between what guests asked for and what kitchens received.
            </p>

            <p className="text-xl font-bold text-charcoal mb-16">
              For a luxury experience, that gap shouldn't exist.
            </p>

            <hr className="my-16" />

            <h2 className="text-4xl font-bold mb-6 font-playfair">Why We Built RoomService AI</h2>

            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              RoomService AI was founded by <strong>Theresa MacDonald</strong>, an experienced technology founder with a deep passion for travel, hospitality, and building systems that work seamlessly across cultures and borders.
            </p>

            <p className="text-lg text-gray-700 leading-relaxed mb-12">
              As a frequent international traveller, Theresa experienced these room service issues repeatedly — not as isolated incidents, but as a structural problem the industry had quietly accepted.
            </p>

            <div className="bg-gray-50 border-l-4 border-copper p-8 my-12 rounded-sm">
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                Despite incredible advances in hotel technology, room service ordering remained outdated:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-6">
                <li>Dependent on voice calls</li>
                <li>Vulnerable to language misunderstandings</li>
                <li>Prone to human error</li>
                <li>Inconsistent in upselling and order confirmation</li>
                <li>Costly for hotels and frustrating for guests</li>
              </ul>
              <p className="text-lg text-gray-700 leading-relaxed">
                Rather than accepting this as "just the way it is," RoomService AI was created with a clear mission:
              </p>
              <p className="text-2xl font-bold text-copper mt-4">
                Fix room service — globally.
              </p>
            </div>

            <hr className="my-16" />

            <h2 className="text-4xl font-bold mb-6 font-playfair">What Makes RoomService AI Different</h2>

            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              RoomService AI is not a chatbot.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              It's not a tablet menu.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-12">
              And it's not another guest app.
            </p>

            <p className="text-xl font-bold text-charcoal mb-8">
              It is an autonomous voice agent, purpose-built for international hospitality environments.
            </p>

            <div className="grid md:grid-cols-2 gap-6 my-12">
              <div className="p-6 bg-white border-2 border-copper rounded-sm">
                <p className="text-gray-700">It listens clearly.</p>
              </div>
              <div className="p-6 bg-white border-2 border-copper rounded-sm">
                <p className="text-gray-700">It understands accents and multiple languages.</p>
              </div>
              <div className="p-6 bg-white border-2 border-copper rounded-sm">
                <p className="text-gray-700">It confirms ingredients and special requests.</p>
              </div>
              <div className="p-6 bg-white border-2 border-copper rounded-sm">
                <p className="text-gray-700">It records and validates every order.</p>
              </div>
              <div className="p-6 bg-white border-2 border-copper rounded-sm">
                <p className="text-gray-700">It upsells consistently and politely.</p>
              </div>
              <div className="p-6 bg-white border-2 border-copper rounded-sm">
                <p className="text-gray-700">And it never gets tired, rushed, or overwhelmed.</p>
              </div>
            </div>

            <p className="text-lg text-gray-700 leading-relaxed mb-16">
              Most importantly, it removes the communication barrier that causes the majority of room service errors — while preserving the human warmth guests expect.
            </p>

            <hr className="my-16" />

            <h2 className="text-4xl font-bold mb-6 font-playfair">Built for Global Hospitality</h2>

            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              RoomService AI is designed for hotels that cater to guests from around the world.
            </p>

            <ul className="space-y-3 text-lg text-gray-700 mb-12">
              <li className="flex items-start gap-3">
                <span className="text-copper font-bold mt-1">✓</span>
                <span>Privacy-first by design.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-copper font-bold mt-1">✓</span>
                <span>GDPR-aligned globally.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-copper font-bold mt-1">✓</span>
                <span>Enterprise-grade security.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-copper font-bold mt-1">✓</span>
                <span>Built to operate across regions, languages, and cultures.</span>
              </li>
            </ul>

            <p className="text-xl text-charcoal font-bold mb-16">
              Our goal is simple: Make room service accurate, effortless, and worthy of luxury again.
            </p>

            <hr className="my-16" />

            <h2 className="text-4xl font-bold mb-6 font-playfair">Our Mission</h2>

            <div className="bg-charcoal text-white p-12 rounded-sm my-12">
              <p className="text-2xl leading-relaxed mb-6">
                To reimagine room service for the modern hotel — by eliminating language barriers, reducing errors, supporting staff, and delivering the experience guests expect from 4- and 5-star hospitality.
              </p>
              <p className="text-xl text-copper font-bold">
                Room service shouldn't be the weak link.
                <br />
                We built RoomService AI to make sure it isn't.
              </p>
            </div>
          </div>
        </div>
      </div>
      <CTASection />
      <Footer />
    </main>
  );
}
