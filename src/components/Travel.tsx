'use client';

export default function Travel() {
  const adventures = [
    {
      id: 1,
      title: 'Mountain Peaks Adventure',
      location: 'Rocky Mountains',
      date: 'Summer 2024',
      description: 'Hiking through breathtaking mountain landscapes',
      image: '⛰️',
    },
    {
      id: 2,
      title: 'Coastal Exploration',
      location: 'Pacific Coast',
      date: 'Fall 2024',
      description: 'Discovering hidden beaches and coastal gems',
      image: '🏖️',
    },
    {
      id: 3,
      title: 'City Adventures',
      location: 'Various Cities',
      date: 'Year-round',
      description: 'Exploring urban cultures and local cuisines',
      image: '🌆',
    },
  ];

  return (
    <section id="travel" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold mb-12 text-center text-primary">
          Travel Adventures
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {adventures.map((adventure) => (
            <div
              key={adventure.id}
              className="rounded-lg shadow-lg hover:shadow-xl transition overflow-hidden bg-gray-50"
            >
              <div className="text-6xl text-center py-8 bg-gradient-to-r from-accent to-secondary">
                {adventure.image}
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-2 text-primary">
                  {adventure.title}
                </h3>
                <p className="text-accent font-semibold mb-2">
                  {adventure.location}
                </p>
                <p className="text-gray-500 text-sm mb-3">
                  {adventure.date}
                </p>
                <p className="text-gray-600">
                  {adventure.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
