import { MapPin, Building2 } from 'lucide-react'

const jobs = [
  {
    company: 'Intermedia',
    logo: 'Intermedia',
    title: 'ADMINISTRATIU/VA BARCELONA',
    description: 'Depures tasques administratives de gestio documental, atencio telefonica i suport a l\'equip. Coneixements en paquet Office i habilitats organitzatives.',
    location: 'Barcelona',
  },
  {
    company: 'SOC',
    logo: 'SOC',
    title: 'ASSISTENT/A TECNICA INFORMATIC/A',
    description: 'Suport tecnic a usuaris, manteniment de equipaments informatics, configuracio de xarxes i resolucio d\'incidencies.',
    location: 'Barcelona',
  },
  {
    company: 'Empresa Tecnologica',
    logo: 'CODE',
    title: 'INFORMATIC/A PROGRAMADOR/A JUNIOR',
    description: 'Desenvolupament de aplicacions web, manteniment de codi, treball amb bases de dades i frameworks moderns.',
    location: 'Barcelona / Remot',
  },
  {
    company: 'Grupo ICA',
    logo: 'ICA',
    title: 'Service Manager REDES',
    description: 'Gestio de serveis de xarxa, coordinacio d\'equips tecnics, planificacio de manteniment i millora continua.',
    location: 'Madrid',
  },
  {
    company: 'i3e',
    logo: 'i3e',
    title: 'TECNICO REDES CISCO Y ARUBA',
    description: 'Configuracio i manteniment de xarxes CISCO i ARUBA, diagnose d\'incidencies, implementacio de solucions.',
    location: 'Barcelona',
  },
]

export default function CercaFeina() {
  return (
    <div className="animate-fadeIn">
      {/* Hero */}
      <section className="relative h-[280px] md:h-[320px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(/chalkboard-bg.jpg)' }}
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-center px-4">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3 drop-shadow-lg">
            Cerca de Feina
          </h1>
          <div className="w-16 h-1 bg-white/80 mx-auto rounded-full" />
        </div>
      </section>

      {/* Job Listings */}
      <section className="py-12 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-6">
            {jobs.map((job, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow-md border border-gray-100 p-6 hover:shadow-lg transition-shadow duration-300"
              >
                <div className="flex flex-col md:flex-row md:items-start gap-4">
                  <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                    {job.logo === 'Intermedia' && (
                      <span className="text-xs text-center leading-tight">Inter<br/>media</span>
                    )}
                    {job.logo === 'SOC' && <span>SOC</span>}
                    {job.logo === 'CODE' && <Building2 className="w-8 h-8" />}
                    {job.logo === 'ICA' && <span className="text-xs">ICA</span>}
                    {job.logo === 'i3e' && <span className="text-sm">i3e</span>}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-800 mb-1">
                      {job.title}
                    </h3>
                    <p className="text-gray-500 text-sm mb-2 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {job.location}
                    </p>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {job.description}
                    </p>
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
