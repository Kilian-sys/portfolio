import { MapPin, Mail, Phone, Calendar, FileText } from 'lucide-react'

export default function SobreMi() {
  return (
    <div className="animate-fadeIn py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 text-center mb-8">
          Sobre Mi
        </h1>
        
        {/* Profile Card */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden mb-8">
          <div className="p-8">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="w-40 h-40 rounded-full overflow-hidden shadow-lg border-4 border-gray-100 flex-shrink-0">
                <img
                  src="/face.png"
                  alt="Kilian Rodriguez"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-center md:text-left">
                <h2 className="text-2xl font-bold text-gray-800 mb-1">Kilian Rodriguez</h2>
                <p className="text-blue-500 font-medium mb-4">Estudiant d'ASIX</p>
                
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex items-center gap-2 justify-center md:justify-start">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    <span>17 d'Agost del 2006</span>
                  </div>
                  <div className="flex items-center gap-2 justify-center md:justify-start">
                    <MapPin className="w-4 h-4 text-gray-400" />
                    <span>Ripollet, Barcelona</span>
                  </div>
                  <div className="flex items-center gap-2 justify-center md:justify-start">
                    <Mail className="w-4 h-4 text-gray-400" />
                    <span>kiliabox17@gmail.com</span>
                  </div>
                  <div className="flex items-center gap-2 justify-center md:justify-start">
                    <Phone className="w-4 h-4 text-gray-400" />
                    <span>653 01 89 45</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bio */}
        <div className="bg-white rounded-xl shadow-md p-8 mb-8">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Objectiu Professional</h3>
          <p className="text-gray-600 leading-relaxed mb-6">
            Continuar desenvolupant-me com a Tecnic en Administracio de Xarxes, amb un enfocament 
            especial en la Ciberseguretat, aprofitant les meves habilitats tecniques i experiencia 
            per implementar solucions innovadores i segures, i contribuir a l'enfortiment de la 
            infraestructura de TIC.
          </p>
          
          <h3 className="text-lg font-bold text-gray-800 mb-4">Competencies</h3>
          <p className="text-gray-600 leading-relaxed">
            Tecnic especialitzat en l'administracio de xarxes, incloent-hi configuracio i manteniment 
            de LAN, WAN i xarxes sense fils, amb capacitat per resoldre problemes tecnics de manera 
            eficaç i comunicar-se clarament amb companys de treball i clients.
          </p>
        </div>

        {/* Experience */}
        <div className="bg-white rounded-xl shadow-md p-8 mb-8">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Experiencia Professional</h3>
          <div className="space-y-4">
            <div className="border-l-4 border-blue-400 pl-4">
              <h4 className="font-semibold text-gray-800">Teleoperador de Call Center B2B</h4>
              <p className="text-sm text-gray-500">Gamma, Sabadell - 572 hores - 2026</p>
            </div>
            <div className="border-l-4 border-green-400 pl-4">
              <h4 className="font-semibold text-gray-800">Tecnic informatic en sistemes microinformatics i xarxes</h4>
              <p className="text-sm text-gray-500">La Gresca, Ripollet - 304 hores - 2023</p>
            </div>
            <div className="border-l-4 border-purple-400 pl-4">
              <h4 className="font-semibold text-gray-800">Professor auxiliar de programes de tecnologia per a nens</h4>
              <p className="text-sm text-gray-500">Espai Infantil de Cerdanyola - 76 hores - 2023</p>
            </div>
          </div>
        </div>

        {/* CV Download */}
        <div className="bg-blue-50 rounded-xl p-8 border border-blue-100 text-center">
          <FileText className="w-10 h-10 text-blue-500 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-gray-800 mb-2">Vols veure el CV complet?</h3>
          <p className="text-gray-600 text-sm mb-4">Descarrega el meu Curriculum Vitae en PDF amb tota la informacio detallada.</p>
          <a
            href="/cv.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-2.5 bg-blue-500 hover:bg-blue-600 text-white rounded-md font-medium transition-colors"
          >
            <FileText className="w-4 h-4" />
            Veure CV
          </a>
        </div>
      </div>
    </div>
  )
}
