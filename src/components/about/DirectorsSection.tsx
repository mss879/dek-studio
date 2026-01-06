import React from 'react';

interface Director {
  name: string;
  position: string;
  image: string;
}

const DirectorsSection: React.FC = () => {
  const directors: Director[] = [
    {
      name: 'Mr. Shameera Jayawardana',
      position: 'CEO / Managing Director',
      image: '/Shameera Jayawadana.jpg'
    },
    {
      name: 'Mr. Ranjith Gunatilleke',
      position: 'Director',
      image: '/Ranjith-Gunatillekeresized.jpg'
    },
    {
      name: 'Mr. Mevan Gunatilleke',
      position: 'Director',
      image: '/Mevan-Gunatillekeupdated.jpg'
    },
    {
      name: 'Mr. Rohana Wannigama',
      position: 'Director',
      image: '/Rohana-Wannigamaresized.jpg'
    },
    {
      name: 'Mr. Wijitha Elapatha',
      position: 'Director',
      image: '/Elapatha.jpg'
    }
  ];

  return (
    <section className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Board of Directors</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Meet the leadership team guiding DEK Studio's vision and strategic direction.
          </p>
        </div>
        
        {/* Single row layout for directors */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {directors.map((director, index) => (
            <div 
              key={index} 
              className="relative flex flex-col gap-4 p-6 rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
              style={{
                backgroundImage: `
                  radial-gradient(at 88% 40%, hsla(240, 15%, 9%, 1) 0px, transparent 85%),
                  radial-gradient(at 49% 30%, hsla(240, 15%, 9%, 1) 0px, transparent 85%),
                  radial-gradient(at 14% 26%, hsla(240, 15%, 9%, 1) 0px, transparent 85%),
                  radial-gradient(at 0% 64%, hsl(220, 99%, 26%) 0px, transparent 85%),
                  radial-gradient(at 41% 94%, hsl(220, 97%, 36%) 0px, transparent 85%),
                  radial-gradient(at 100% 99%, hsl(220, 94%, 13%) 0px, transparent 85%)
                `
              }}
            >
              {/* Border effect */}
              <div className="absolute z-0 inset-0 overflow-hidden">
                <div className="absolute inset-0 border border-white/10 rounded-xl overflow-hidden">
                  <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/50 to-transparent transform -translate-x-full hover:translate-x-full transition-transform duration-1500"></div>
                </div>
              </div>
              
              {/* Content */}
              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="mb-4 bg-white/10 p-1 rounded-full">
                  <img 
                    src={director.image}
                    alt={director.name} 
                    className="w-24 h-24 object-cover object-center object-top rounded-full border-2 border-blue-500"
                    style={{
                      objectPosition: director.name === 'Mr. Ranjith Gunatilleke' 
                        ? 'center 45%' 
                        : (director.name === 'Mr. Mevan Gunatilleke' || director.name === 'Mr. Rohana Wannigama') 
                          ? 'center 35%' 
                          : 'center'
                    }}
                  />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-1">{director.name}</h3>
                  <p className="text-sm text-blue-200">
                    {director.position}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DirectorsSection;