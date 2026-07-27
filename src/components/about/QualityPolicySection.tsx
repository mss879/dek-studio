import React, { useState } from 'react';
import {
  ShieldCheck,
  Lightbulb,
  ClipboardCheck,
  Users,
  RefreshCcw,
  ChevronDown,
} from 'lucide-react';
import SectionHeading from './SectionHeading';

interface PolicyItem {
  icon: React.ElementType;
  title: string;
  content: string;
}

const policies: PolicyItem[] = [
  {
    icon: ShieldCheck,
    title: 'Our Commitment to Quality',
    content:
      'DEK Studio (Pvt) Ltd as a team is committed to provide quality products (MEP projects) and services in Sri Lanka and overseas, which meet or exceed the requirements and expectations at an affordable price to all clients ensuring stakeholders and clients satisfaction of all national and international MEP projects. This is achieved by monitoring of all processes with the support of valuable suppliers, sub-contractors and by compliance of International and National supply chain legislations ensuring harmony with the employees, stakeholders and the environment.',
  },
  {
    icon: Lightbulb,
    title: 'Innovation & Continual Improvement',
    content:
      'By encouraging and enabling culture, we promote creativity, innovation and knowledge management to continually improve process outputs and outcomes. Actively pursue quality improvements through programs that enable each employee to do their job right the first time and every time.',
  },
  {
    icon: ClipboardCheck,
    title: 'An Integrated Quality Management System',
    content:
      "High quality is an integrated part of DEK's management System. Our Quality Management System documents the coordination of processes within our Organisation.",
  },
  {
    icon: Users,
    title: 'Client & Stakeholder Focus',
    content:
      'We always focus on our clients and the corporation between our customers, clients, suppliers, stakeholders (both internal and external) and employees.',
  },
  {
    icon: RefreshCcw,
    title: 'Managing Quality Deviations',
    content:
      'Any quality deviations will be registered and dealt with through our Quality Management System to avoid any recurrence.',
  },
];

const QualityPolicySection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-1/4 left-0 w-1/3 h-64 bg-blue-50 rounded-full opacity-50 blur-3xl"></div>

      <div className="container mx-auto px-6 relative z-10">
        <SectionHeading
          title="Quality Policy"
          subtitle="Quality is built into every process we run. Select a policy below to read our commitment in full."
          className="mb-14"
        />

        <div className="max-w-4xl mx-auto space-y-4">
          {policies.map((policy, index) => {
            const Icon = policy.icon;
            const isOpen = openIndex === index;

            return (
              <div
                key={policy.title}
                className={`rounded-xl border overflow-hidden transition-all duration-300 ${
                  isOpen
                    ? 'border-blue-600 shadow-lg shadow-blue-600/10 bg-white'
                    : 'border-gray-200 bg-white hover:border-blue-300 hover:shadow-md'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggle(index)}
                  aria-expanded={isOpen}
                  aria-controls={`quality-policy-panel-${index}`}
                  className="w-full flex items-center gap-4 text-left px-6 py-5 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                >
                  <span
                    className={`flex-shrink-0 w-11 h-11 rounded-lg flex items-center justify-center transition-colors duration-300 ${
                      isOpen ? 'bg-blue-600' : 'bg-blue-100'
                    }`}
                  >
                    <Icon
                      className={`h-5 w-5 transition-colors duration-300 ${
                        isOpen ? 'text-white' : 'text-blue-700'
                      }`}
                    />
                  </span>

                  <span className="flex-1 text-lg md:text-xl font-semibold text-gray-900">
                    {policy.title}
                  </span>

                  <ChevronDown
                    className={`flex-shrink-0 h-5 w-5 text-blue-600 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <div
                  id={`quality-policy-panel-${index}`}
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 pl-[4.75rem] text-gray-600 leading-relaxed text-justify">
                      {policy.content}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default QualityPolicySection;
