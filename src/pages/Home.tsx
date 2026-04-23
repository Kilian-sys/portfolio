import { Link } from 'react-router-dom'
import { Mail, ChevronRight, FileText, Send, Search } from 'lucide-react'

interface ClassItem {
  id: string
  title: string
  image: string
}

interface HomeProps {
  classData: ClassItem[]
}

export default function Home({ classData }: HomeProps) {
  return (
    <div className="animate-fadeIn">
      {/* Hero Section */}
      <section className="relative h-[400px] md:h-[500px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(/hero-bg.jpg)' }}
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 drop-shadow-lg">
            El meu Portafoli
          </h1>
          <p className="text-white/90 text-lg mb-2">Kilian Rodriguez</p>
          <div className="w-20 h-1 bg-white/80 mx-auto rounded-full" />
        </div>
      </section>

      {/* Index Section - CV, Carta, Cerca Feina */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 text-center mb-4">
            Documents Personals
          </h2>
          <p className="text-gray-500 text-center mb-10 max-w-lg mx-auto">
            Aqui trobaras el meu Curriculum, la Carta d'autocandidatura i el Cerca de Feina amb ofertes reals.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* CV Card */}
            <a
              href="/cv.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100"
            >
              <div className="h-40 bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center">
                <FileText className="w-16 h-16 text-white/90 group-hover:scale-110 transition-transform duration-300" />
              </div>
              <div className="p-6 text-center">
                <h3 className="text-lg font-bold text-gray-800 mb-2">Curriculum Vitae</h3>
                <p className="text-gray-500 text-sm mb-4">El meu CV complet amb la meva formacio i experiencia.</p>
                <span className="inline-flex items-center gap-1 text-blue-500 font-medium text-sm group-hover:text-blue-700 transition-colors">
                  Veure CV <ChevronRight className="w-4 h-4" />
                </span>
              </div>
            </a>

            {/* Carta Autocandidatura Card */}
            <a
              href="/carta-autocandidatura.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100"
            >
              <div className="h-40 bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center">
                <Send className="w-16 h-16 text-white/90 group-hover:scale-110 transition-transform duration-300" />
              </div>
              <div className="p-6 text-center">
                <h3 className="text-lg font-bold text-gray-800 mb-2">Carta d'autocandidatura</h3>
                <p className="text-gray-500 text-sm mb-4">La meva carta de presentacio per a futures opportunitats.</p>
                <span className="inline-flex items-center gap-1 text-purple-500 font-medium text-sm group-hover:text-purple-700 transition-colors">
                  Veure Carta <ChevronRight className="w-4 h-4" />
                </span>
              </div>
            </a>

            {/* Cerca de Feina Card */}
            <a
              href="/cerca-feina-doc.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100"
            >
              <div className="h-40 bg-gradient-to-br from-green-500 to-green-700 flex items-center justify-center">
                <Search className="w-16 h-16 text-white/90 group-hover:scale-110 transition-transform duration-300" />
              </div>
              <div className="p-6 text-center">
                <h3 className="text-lg font-bold text-gray-800 mb-2">Cerca de Feina</h3>
                <p className="text-gray-500 text-sm mb-4">Recull d'ofertes de treball trobades a Feina Activa.</p>
                <span className="inline-flex items-center gap-1 text-green-500 font-medium text-sm group-hover:text-green-700 transition-colors">
                  Veure Ofertes <ChevronRight className="w-4 h-4" />
                </span>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* Sobre Mi Section */}
      <section className="py-16 px-4 bg-[#F0F4F8]">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
            <div className="w-48 h-48 md:w-56 md:h-56 flex-shrink-0 rounded-full overflow-hidden shadow-lg border-4 border-white">
              <img
                src="/face.png"
                alt="Kilian Rodriguez"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="text-center md:text-left">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
                Sobre Mi
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Em dic Kilian Rodriguez i soc un estudiant de cicle superior d'ASIX (Administracio de Sistemes Informatics en Xarxa) 
                a l'Institut Sabadell. Al meu portafoli es pot trobar tota mena de treballs i experiencies que he adquirit 
                durant aquests anys, tant del cicle de SMX com del d'ASIX que estic cursant actualment.
              </p>
              <Link
                to="/sobre-mi"
                className="inline-flex items-center gap-1 mt-4 text-blue-500 hover:text-blue-700 font-medium transition-colors"
              >
                Saber mes <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Classes Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 text-center mb-10">
            Classes
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {classData.map((cls) => (
              <Link
                key={cls.id}
                to={`/classe/${cls.id}`}
                className="group bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100"
              >
                <div className="h-40 overflow-hidden">
                  <img
                    src={cls.image}
                    alt={cls.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-800 text-center text-sm">
                    {cls.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-8 px-4 bg-[#E8EDF2]">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-12">
          <span className="text-gray-700 font-medium">Contacta amb mi!!</span>
          <a
            href="mailto:kiliabox17@gmail.com"
            className="inline-flex items-center gap-2 px-6 py-2.5 bg-gray-500 hover:bg-gray-600 text-white rounded-md text-sm font-medium transition-colors"
          >
            <Mail className="w-4 h-4" />
            kiliabox17@gmail.com
          </a>
        </div>
      </section>
    </div>
  )
}
