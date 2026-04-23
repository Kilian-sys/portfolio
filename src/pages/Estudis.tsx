import { GraduationCap, Calendar, MapPin, BookOpen } from 'lucide-react'

const studies = [
  {
    title: 'CFGS ASIX - Administracio de Sistemes Informatics en Xarxa',
    center: 'Institut Sabadell',
    years: '2024 - 2026 (En curs)',
    description: 'Cicle Formatiu de Grau Superior. Formacio avancada en administracio de servidors, xarxes, seguretat informatica, serveis en cloud, automatitzacio amb Ansible i Kubernetes, i hacking etic.',
    modules: [
      'M7/M11: Seguretat Informatica (Seguretat ofensiva, xarxes, resposta a incidents)',
      'M8: Serveis de Xarxa (DHCP, DNS, Web, Correu, Streaming)',
      'M9: Automatitzacio del sistema (PowerShell)',
      'M10/M12: Ansible i Kubernetes',
      'M13: Serveis de Xarxa i Internet',
      'Projecte d\'optativa: Hacking Etic',
    ],
    level: 'superior',
  },
  {
    title: 'CFGM SMX - Sistemes Microinformatics i Xarxes',
    center: 'Institut La Ferreria, Montcada de Reixac',
    years: '2022 - 2024',
    description: 'Cicle Formatiu de Grau Mitja. Formacio en muntatge i manteniment d\'equips informatics, configuracio de xarxes locals, sistemes operatius i aplicacions ofimatiques.',
    modules: [
      'Muntatge i manteniment d\'equips',
      'Sistemes operatius (Windows, Linux)',
      'Aplicacions ofimatiques',
      'Xarxes locals',
      'Seguretat informatica',
    ],
    level: 'mitja',
  },
  {
    title: 'Educacio Secundaria Obligatoria (ESO)',
    center: 'Institut Can Mas, Ripollet',
    years: '2018 - 2022',
    description: 'Estudis de secundaria finalitzats amb el titol de graduat en Educacio Secundaria Obligatoria.',
    modules: [],
    level: 'eso',
  },
]

export default function Estudis() {
  return (
    <div className="animate-fadeIn">
      {/* Hero */}
      <section className="relative h-[300px] md:h-[360px] flex items-center justify-center overflow-hidden bg-gradient-to-br from-gray-700 to-gray-900">
        <div className="relative z-10 text-center px-4">
          <GraduationCap className="w-16 h-16 text-white/80 mx-auto mb-4" />
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3 drop-shadow-lg">
            [Els meus estudis]
          </h1>
          <div className="w-16 h-1 bg-white/80 mx-auto rounded-full" />
        </div>
      </section>

      {/* Studies List */}
      <section className="py-12 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-8">
            {studies.map((study, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow duration-300"
              >
                <div className="p-6 md:p-8">
                  <div className="flex flex-col md:flex-row md:items-start gap-4 md:gap-6">
                    <div className={`w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0 ${
                      study.level === 'superior' 
                        ? 'bg-blue-50' 
                        : study.level === 'mitja'
                        ? 'bg-green-50'
                        : 'bg-gray-50'
                    }`}>
                      <GraduationCap className={`w-7 h-7 ${
                        study.level === 'superior'
                          ? 'text-blue-500'
                          : study.level === 'mitja'
                          ? 'text-green-500'
                          : 'text-gray-500'
                      }`} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-800 mb-2">
                        {study.title}
                      </h3>
                      <div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-4">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5" />
                          {study.center}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" />
                          {study.years}
                        </span>
                      </div>
                      <p className="text-gray-600 leading-relaxed mb-4">
                        {study.description}
                      </p>
                      {study.modules.length > 0 && (
                        <div>
                          <h4 className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-1">
                            <BookOpen className="w-3.5 h-3.5" />
                            Continguts / Moduls:
                          </h4>
                          <ul className="space-y-1.5">
                            {study.modules.map((mod, mIndex) => (
                              <li key={mIndex} className="text-sm text-gray-600 flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 flex-shrink-0" />
                                {mod}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
