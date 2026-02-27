export interface DemoComponent {
  name: string;
  category: string;
  code: string;
}

export const DEMO_COMPONENTS: DemoComponent[] = [
  {
    name: 'Pricing Card',
    category: 'marketing',
    code: `import React from 'react';

interface Tier {
  name: string;
  price: number;
  features: string[];
  featured?: boolean;
}

const tiers: Tier[] = [
  {
    name: 'Starter',
    price: 9,
    features: ['5 projects', '10GB storage', 'Email support', 'Basic analytics'],
  },
  {
    name: 'Pro',
    price: 29,
    featured: true,
    features: ['Unlimited projects', '100GB storage', 'Priority support', 'Advanced analytics', 'Custom domain'],
  },
  {
    name: 'Enterprise',
    price: 99,
    features: ['Everything in Pro', 'Custom integrations', 'Dedicated support', 'SLA guarantee', 'SSO'],
  },
];

const TierCard: React.FC<{ tier: Tier }> = ({ tier }) => (
  <article
    className={\`rounded-2xl p-8 border flex flex-col transition-transform \${
      tier.featured
        ? 'bg-violet-600 border-violet-400 scale-105 shadow-2xl shadow-violet-900/40'
        : 'bg-gray-900 border-gray-800 hover:border-gray-700'
    }\`}
  >
    {tier.featured && (
      <span className="self-start mb-4 px-3 py-1 bg-white/20 text-white text-xs font-semibold uppercase tracking-wider rounded-full">
        Most Popular
      </span>
    )}
    <h3 className={\`text-xl font-semibold mb-2 \${tier.featured ? 'text-white' : 'text-gray-100'}\`}>
      {tier.name}
    </h3>
    <p className={\`text-4xl font-bold mb-6 \${tier.featured ? 'text-white' : 'text-violet-400'}\`}>
      \${tier.price}
      <span className="text-sm font-normal opacity-60">/mo</span>
    </p>
    <ul className="space-y-3 flex-1 mb-8" aria-label={\`\${tier.name} plan features\`}>
      {tier.features.map((f) => (
        <li
          key={f}
          className={\`flex items-center gap-2 text-sm \${tier.featured ? 'text-violet-100' : 'text-gray-400'}\`}
        >
          <span aria-hidden="true" className="text-base">✓</span>
          {f}
        </li>
      ))}
    </ul>
    <button
      aria-label={\`Get started with \${tier.name} plan at \$\${tier.price} per month\`}
      className={\`w-full py-3 rounded-xl font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 \${
        tier.featured
          ? 'bg-white text-violet-700 hover:bg-violet-50 focus:ring-white'
          : 'bg-violet-600 text-white hover:bg-violet-700 focus:ring-violet-500'
      }\`}
    >
      Get Started
    </button>
  </article>
);

const GeneratedComponent: React.FC = () => (
  <section aria-label="Pricing plans" className="min-h-screen bg-gray-950 flex items-center justify-center p-8">
    <div className="max-w-5xl w-full mx-auto">
      <header className="text-center mb-12">
        <h2 className="text-4xl font-bold text-white mb-3">Simple, Transparent Pricing</h2>
        <p className="text-gray-400 text-lg">No hidden fees. Cancel anytime. Upgrade or downgrade at any time.</p>
      </header>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
        {tiers.map((tier) => (
          <TierCard key={tier.name} tier={tier} />
        ))}
      </div>
    </div>
  </section>
);

export default GeneratedComponent;`,
  },

  {
    name: 'Dashboard Stats',
    category: 'dashboard',
    code: `import React from 'react';

interface Stat {
  label: string;
  value: string;
  change: string;
  positive: boolean;
  icon: string;
}

const stats: Stat[] = [
  { label: 'Total Revenue', value: '$48,295', change: '+12.5%', positive: true, icon: '💰' },
  { label: 'Active Users', value: '3,842', change: '+8.1%', positive: true, icon: '👥' },
  { label: 'Conversion Rate', value: '3.24%', change: '-0.4%', positive: false, icon: '📈' },
  { label: 'Avg Session', value: '4m 32s', change: '+22s', positive: true, icon: '⏱️' },
];

const StatCard: React.FC<{ stat: Stat }> = ({ stat }) => (
  <article className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-gray-700 transition-colors">
    <div className="flex items-center justify-between mb-4">
      <span className="text-2xl" aria-hidden="true">{stat.icon}</span>
      <span
        aria-label={\`\${stat.positive ? 'Increased' : 'Decreased'} by \${stat.change}\`}
        className={\`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full \${
          stat.positive
            ? 'bg-green-900/40 text-green-400'
            : 'bg-red-900/40 text-red-400'
        }\`}
      >
        <span aria-hidden="true">{stat.positive ? '↑' : '↓'}</span>
        {stat.change}
      </span>
    </div>
    <p className="text-gray-400 text-sm mb-1">{stat.label}</p>
    <p className="text-3xl font-bold text-white">{stat.value}</p>
  </article>
);

const GeneratedComponent: React.FC = () => (
  <main className="bg-gray-950 min-h-screen p-8">
    <header className="mb-8">
      <h1 className="text-2xl font-bold text-white">Dashboard Overview</h1>
      <p className="text-gray-400 text-sm mt-1">Last updated: just now</p>
    </header>
    <div
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
      role="list"
      aria-label="Key performance metrics"
    >
      {stats.map((s) => (
        <div key={s.label} role="listitem">
          <StatCard stat={s} />
        </div>
      ))}
    </div>
  </main>
);

export default GeneratedComponent;`,
  },

  {
    name: 'Sign In Form',
    category: 'auth',
    code: `import React, { useState } from 'react';

const GeneratedComponent: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-gray-950 flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div
            className="w-14 h-14 bg-violet-600 rounded-2xl mx-auto mb-5 flex items-center justify-center shadow-lg shadow-violet-900/50"
            aria-hidden="true"
          >
            <span className="text-white text-2xl font-bold">P</span>
          </div>
          <h1 className="text-2xl font-bold text-white">Welcome back</h1>
          <p className="text-gray-400 mt-2 text-sm">Sign in to your PixelForge account</p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-gray-900 border border-gray-800 rounded-2xl p-8 space-y-5"
          aria-label="Sign in form"
          noValidate
        >
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
              Email address
            </label>
            <input
              id="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className="w-full bg-gray-800 border border-gray-700 text-white rounded-xl px-4 py-3 text-sm placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-colors"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label htmlFor="password" className="block text-sm font-medium text-gray-300">
                Password
              </label>
              <button
                type="button"
                className="text-xs text-violet-400 hover:text-violet-300 focus:outline-none focus:underline"
              >
                Forgot password?
              </button>
            </div>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-gray-800 border border-gray-700 text-white rounded-xl px-4 py-3 pr-12 text-sm placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 focus:outline-none focus:ring-2 focus:ring-violet-500 rounded"
              >
                {showPassword ? '🙈' : '👁️'}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading || !email || !password}
            aria-busy={loading}
            className="w-full bg-violet-600 hover:bg-violet-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-xl transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-violet-500 focus:ring-offset-gray-900"
          >
            {loading ? 'Signing in…' : 'Sign in'}
          </button>

          <p className="text-center text-sm text-gray-500">
            Don't have an account?{' '}
            <button type="button" className="text-violet-400 hover:text-violet-300 focus:outline-none focus:underline">
              Sign up free
            </button>
          </p>
        </form>
      </div>
    </main>
  );
};

export default GeneratedComponent;`,
  },
];
