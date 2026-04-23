interface Activity {
  name: string
  image: string
}

interface ClassData {
  id: string
  title: string
  description: string
  image: string
  activities: Activity[]
}

interface ClassPageProps {
  cls: ClassData
}

export default function ClassPage({ cls }: ClassPageProps) {
  return (
    <div className="animate-fadeIn">
      {/* Hero with Chalkboard */}
      <section className="relative h-[300px] md:h-[360px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(/chalkboard-bg.jpg)' }}
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-center px-4 max-w-3xl">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 drop-shadow-lg">
            {cls.title}
          </h1>
          <div className="w-16 h-1 bg-white/80 mx-auto rounded-full mb-6" />
          <p className="text-white/90 text-sm md:text-base leading-relaxed max-w-2xl mx-auto">
            {cls.description}
          </p>
        </div>
      </section>

      {/* Activities Section */}
      <section className="py-12 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-blue-500 text-center mb-10">
            Activitats fetes a classe
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {cls.activities.map((activity, index) => (
              <div
                key={index}
                className="group bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="h-56 overflow-hidden bg-gray-50 flex items-center justify-center">
                  <img
                    src={activity.image}
                    alt={activity.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4 text-center">
                  <h3 className="font-semibold text-gray-800">
                    {activity.name}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
