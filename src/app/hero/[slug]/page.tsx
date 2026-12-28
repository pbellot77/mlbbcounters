import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { heroes } from '@/data/heroes';
import { getCounters } from '@/data/counters';
import { ArrowLeft } from 'lucide-react';
import Advertisement from '@/components/Advertisement';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function HeroPage({ params }: PageProps) {
  const { slug } = await params;

  // Convert slug back to hero name (e.g. "aamon" → "Aamon")
  const heroName = slug
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

  const hero = heroes.find(
    (h) => h.name.toLowerCase() === heroName.toLowerCase()
  );

  if (!hero) {
    notFound();
  }

  const counters = getCounters(hero.name) as {
  EXP?: string[];
  Mid?: string[];
  Gold?: string[];
  Jungle?: string[];
  Roam?: string[];
} | null;

const lanes = ['EXP', 'Mid', 'Gold', 'Jungle', 'Roam'] as const;

  // Helper to get image of a counter hero
  const getHeroImage = (name: string) => {
    return heroes.find((h) => h.name === name)?.imageUrl || '';
  };

  return (
    <div className="min-h-screen bg-[#1E2533] text-white">
      {/* Header */}
      <div className="bg-[#252B3B] border-b border-gray-700">
        <div className="container mx-auto px-4 py-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-gray-300 hover:text-white mb-6 transition"
          >
            <ArrowLeft size={20} />
            Back to all heroes
          </Link>

          <div className="flex items-center gap-6">
            <Image
              src={hero.imageUrl}
              alt={hero.name}
              width={96}
              height={96}
              className="rounded-xl object-cover"
            />
            <div>
              <h1 className="text-3xl font-bold">{hero.name}</h1>
              <span className="inline-block mt-2 px-3 py-1 bg-blue-900/50 text-blue-200 rounded-full text-sm">
                {hero.role}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Counters by Lane */}
      <main className="container mx-auto px-4 py-8">
        <h2 className="text-2xl font-semibold mb-6">Counters by Lane</h2>

        <div className="space-y-6">
          {lanes.map((lane) => {
            const laneCounters = counters?.[lane] || [];

            return (
              <div key={lane} className="bg-[#252B3B] rounded-xl p-5">
                <h3 className="text-lg font-medium text-blue-300 mb-4">
                  {lane} Lane
                </h3>

                {laneCounters.length === 0 ? (
                  <p className="text-gray-400 text-sm">No counters listed yet</p>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                    {laneCounters.map((counterName) => (
                      <Link
                        key={counterName}
                        href={`/hero/${counterName.toLowerCase().replace(/\s+/g, '-')}`}
                        className="flex items-center gap-3 bg-[#1E2533] hover:bg-[#353B4B] p-3 rounded-lg transition"
                      >
                        <Image
                          src={getHeroImage(counterName)}
                          alt={counterName}
                          width={40}
                          height={40}
                          className="rounded object-cover"
                        />
                        <span className="text-sm font-medium">{counterName}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
        <div className="mt-10">
            <Advertisement
              slot="hero-page-ad-slot"
              className="max-w-2xl mx-auto"
         />
</div>
      </main>
    </div>
  );
}