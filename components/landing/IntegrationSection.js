import { Check, Mic, Server } from 'lucide-react';
import ScrollAnimation from '../animations/ScrollAnimation';

export default function IntegrationSection() {
  return (
    <section id="integration" className="py-24 bg-charcoal text-white relative overflow-hidden">
      {/* Copper Geometric Accents */}
      <div className="absolute top-0 right-0 w-64 h-full border-l border-white/5 bg-white/5 skew-x-12 transform origin-top-right"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row gap-16 items-center">
          <ScrollAnimation animation="fade-right" duration={600} className="md:w-1/2">
            <div>
            <h2 className="text-4xl font-bold mb-6 font-playfair">
              Built for <span className="text-copper">Simphony</span>
            </h2>
            <p className="text-gray-400 mb-8 text-lg">
              We don't use tablets or clumsy workarounds. We use the official Hospitality
              Integration Platform (OHIP) to inject orders directly into your kitchen printers.
            </p>

            <ul className="space-y-6">
              <li className="flex items-start">
                <div className="flex-shrink-0 w-6 h-6 rounded bg-copper flex items-center justify-center mt-1">
                  <Check className="w-4 h-4 text-white" />
                </div>
                <div className="ml-4">
                  <h4 className="text-lg font-bold">Standardized Kitchen Tickets</h4>
                  <p className="text-gray-400 text-sm">
                    No shorthand. No bad handwriting. Tickets print exactly how the Chef wants
                    them.
                  </p>
                </div>
              </li>
              <li className="flex items-start">
                <div className="flex-shrink-0 w-6 h-6 rounded bg-copper flex items-center justify-center mt-1">
                  <Check className="w-4 h-4 text-white" />
                </div>
                <div className="ml-4">
                  <h4 className="text-lg font-bold">Menu Sync</h4>
                  <p className="text-gray-400 text-sm">
                    When you 86 an item in Simphony, the AI stops selling it instantly. No manual
                    updates required.
                  </p>
                </div>
              </li>
              <li className="flex items-start">
                <div className="flex-shrink-0 w-6 h-6 rounded bg-copper flex items-center justify-center mt-1">
                  <Check className="w-4 h-4 text-white" />
                </div>
                <div className="ml-4">
                  <h4 className="text-lg font-bold">The "Human Handoff"</h4>
                  <p className="text-gray-400 text-sm">
                    If the AI detects an angry guest or a complex request, it instantly patches the
                    call to your Duty Manager.
                  </p>
                </div>
              </li>
            </ul>
            </div>
          </ScrollAnimation>
          <ScrollAnimation animation="fade-left" duration={600} delay={200} className="md:w-1/2">
            <div>
            {/* Oracle Badge/Graphic */}
            <div className="bg-white p-8 rounded shadow-2xl relative">
              {/* Top Bar */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-gray-800 to-copper"></div>

              <div className="flex justify-center mb-8 pt-4">
                {/* Simple CSS representation of integration */}
                <div className="flex items-center gap-4">
                  <div className="w-24 h-24 bg-charcoal rounded flex items-center justify-center text-copper font-bold flex-col shadow-lg">
                    <Mic className="mb-2" />
                    AI
                  </div>
                  <div className="h-1 w-12 bg-gray-300 relative">
                    <div className="absolute -top-1.5 right-0 w-3 h-3 bg-copper transform rotate-45"></div>
                  </div>
                  <div className="w-24 h-24 bg-gray-100 rounded flex items-center justify-center text-red-700 font-bold border border-gray-200 flex-col shadow-lg">
                    <Server className="mb-2" />
                    POS
                  </div>
                </div>
              </div>
              <div className="bg-gray-900 border border-gray-700 p-4 rounded text-xs font-mono text-gray-300 mb-4 shadow-inner">
                <span className="text-green-400">POST</span> /api/v1/checks/fire <br />
                {'{'}<br />
                &nbsp;&nbsp;"item": <span className="text-copper">"Club Sandwich"</span>,<br />
                &nbsp;&nbsp;"mod": ["No Mayo", "Add Bacon"],<br />
                &nbsp;&nbsp;"upsell": <span className="text-copper">"Glass_Malbec_Red"</span>
                <br />
                {'}'}
              </div>
              <p className="text-center text-xs text-gray-500 uppercase tracking-widest font-bold">
                Verified OHIP Integration
              </p>
            </div>
            </div>
          </ScrollAnimation>
        </div>
      </div>
    </section>
  );
}
