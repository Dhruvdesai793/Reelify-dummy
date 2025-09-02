import React, { useRef, useEffect } from 'react';
import NeobrutalistButton from '../components/common/NeobrutalistButton';

const pricingPlans = [
  {
    name: 'Starter',
    price: '$9/mo',
    features: ['Up to 5 videos', 'Basic analytics'],
    gradient: 'from-[#1f4037] to-[#99f2c8]',
  },
  {
    name: 'Pro',
    price: '$29/mo',
    features: ['Unlimited videos', 'Advanced analytics', 'Priority support'],
    gradient: 'from-[#434343] to-[#000000]',
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    features: ['White-label', 'Dedicated manager', 'SLAs'],
    gradient: 'from-[#8360c3] to-[#2ebf91]',
  },
];

const Pricing = () => {
  const pageRef = useRef(null);

  useEffect(() => {
    if (pageRef.current) {
      pageRef.current.style.viewTransitionName = 'page-content';
    }
    return () => {
      if (pageRef.current) {
        pageRef.current.style.viewTransitionName = '';
      }
    };
  }, []);

  return (
    <div ref={pageRef} className="min-h-screen px-4 sm:px-6 pt-24 pb-20 text-white bg-gradient-to-b from-black via-gray-900 to-black">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-center mb-6 leading-tight tracking-tight text-glow-neon-blue animate-fade-in-slide-up">
          Simple, Transparent Pricing
        </h1>
        <p className="text-lg text-center text-light-grey mb-12 max-w-2xl mx-auto animate-fade-in-slide-up" style={{ animationDelay: '0.2s' }}>
          Whether you're a creator, business, or agency—get the tools to grow.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {pricingPlans.map((plan, index) => (
            <div
              key={index}
              className={`card relative rounded-2xl p-6 border border-neon-blue text-white shadow-brutal-lg-neon-blue backdrop-blur-md bg-gradient-to-br ${plan.gradient}`}
              style={{ viewTransitionName: `card-plan-${index}` }}
            >
              <h2 className="text-xl font-bold mb-4 text-glow-neon-pink animate-fade-in-slide-up">{plan.name}</h2>
              <p className="text-lg font-semibold mb-6 text-light-grey animate-fade-in-slide-up" style={{ animationDelay: '0.2s' }}>{plan.price}</p>
              <ul className="text-sm space-y-3 text-light-grey font-light">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-2 animate-fade-in-slide-up" style={{ animationDelay: `${0.3 + idx * 0.1}s` }}>
                    <span className="text-lime-green">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <NeobrutalistButton
                text="Choose Plan"
                onClick={() => console.log(`Chose ${plan.name}`)}
                style={{ animationDelay: '0.5s', marginTop: '1.5rem' }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Pricing;