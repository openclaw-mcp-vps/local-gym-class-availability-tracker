export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="flex flex-col items-center justify-center text-center px-4 py-24 max-w-3xl mx-auto">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#58a6ff] bg-[#58a6ff]/10 px-3 py-1 rounded-full mb-6">
          Never miss a class again
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-5">
          Track Gym Class Availability &amp;{" "}
          <span className="text-[#58a6ff]">Get Instant Alerts</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mb-8">
          GymAlert monitors your favourite boutique gym schedules and sends you
          an email or SMS the moment a spot opens in a waitlisted class.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold text-base px-8 py-3 rounded-lg transition-colors"
        >
          Start Tracking – $8/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">Cancel anytime. No contracts.</p>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 w-full text-left">
          {[
            { icon: "🔍", title: "Monitor Any Gym", body: "Add your gym URL and we poll availability every few minutes." },
            { icon: "⚡", title: "Instant Notifications", body: "Get email or SMS the second a spot opens up." },
            { icon: "📅", title: "Pick Your Classes", body: "Watchlist specific instructors, times, or class types." }
          ].map((f) => (
            <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="text-2xl mb-2">{f.icon}</div>
              <h3 className="font-semibold text-white mb-1">{f.title}</h3>
              <p className="text-sm text-[#8b949e]">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="flex flex-col items-center px-4 py-16" id="pricing">
        <h2 className="text-2xl font-bold text-white mb-10">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 max-w-sm w-full text-center shadow-lg shadow-[#58a6ff]/10">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#58a6ff] mb-2">Pro</p>
          <p className="text-5xl font-extrabold text-white mb-1">$8</p>
          <p className="text-[#8b949e] mb-6">per month</p>
          <ul className="text-sm text-[#c9d1d9] space-y-2 mb-8 text-left">
            {[
              "Unlimited gym locations",
              "Unlimited class watchlists",
              "Email + SMS notifications",
              "Check interval: every 3 min",
              "Priority support"
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-[#58a6ff]">✓</span> {item}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-4 py-16" id="faq">
        <h2 className="text-2xl font-bold text-white text-center mb-10">FAQ</h2>
        <div className="space-y-6">
          {[
            {
              q: "Which gyms are supported?",
              a: "Any gym with a public-facing schedule page or booking API. We support Mindbody, Pike13, Glofox, and custom sites. Just paste the URL and we handle the rest."
            },
            {
              q: "How quickly will I be notified?",
              a: "We check availability every 3 minutes. Once a spot opens you'll receive an email and optional SMS within seconds of our next check."
            },
            {
              q: "Can I cancel anytime?",
              a: "Yes. Cancel with one click from your account dashboard. You keep access until the end of your billing period with no questions asked."
            }
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <h3 className="font-semibold text-white mb-2">{item.q}</h3>
              <p className="text-sm text-[#8b949e]">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-xs text-[#8b949e] py-8 border-t border-[#30363d]">
        © {new Date().getFullYear()} GymAlert. All rights reserved.
      </footer>
    </main>
  );
}
