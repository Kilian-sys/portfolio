import { Globe, Server, Wrench, ExternalLink } from 'lucide-react'

const projects = [
  {
    title: 'Null Lab',
    subtitle: 'Projecte de SMX',
    description: `Null Lab es un projecte realitzat durant el cicle de SMX. Consisteix en crear una pagina web accessible dissenyada especificament per a persones que tenen capacitats de memoria diferides. La web esta pensada perque puguin memoritzar i practicar exercicis de memoria de manera interactiva i adaptada a les seves necessitats.`,
    technologies: ['HTML', 'CSS', 'JavaScript', 'Disseny Accessible'],
    icon: Globe,
    color: 'from-orange-400 to-red-500',
    status: 'Completat',
  },
  {
    title: 'Servidor de Monitoratge Active Directory',
    subtitle: 'Projecte de gestio de sistemes',
    description: `Aquest projecte consisteix en un servidor de monitoratge per a Active Directory creat principalment per poder monitorar el servei. El sistema permet veure si els servidors estan en linia, tambe de qui son els usuaris connectats, les aplicacions obertes, poder obrir i tancar processos i els recursos. Tambe gestiona les tasques actives i el seu consum, adicio d'atributs de tres nivells, els usuaris actius i les seves sessions, els logs i registres, i el rendiment general del sistema.`,
    technologies: ['Windows Server', 'Active Directory', 'PowerShell', 'Monitoratge'],
    icon: Server,
    color: 'from-blue-500 to-indigo-600',
    status: 'Completat',
  },
  {
    title: 'Dandy Dash',
    subtitle: "Projecte d'ASIX",
    description: `Dandy Dash es un projecte del cicle d'ASIX que consisteix en actualitzar Active Directory i LDAP per a Samba4. El que s'ha de fer es acostumar el servei per als usuaris i donar una copia, sintetitzar agents que poden crear varies automatitzacions i operacions que mantenen el sistema tan rapid i eficient, sense errors i sense perdua de temps.`,
    technologies: ['Samba4', 'LDAP', 'Active Directory', 'Linux', 'Automatitzacio'],
    icon: Wrench,
    color: 'from-green-500 to-teal-600',
    status: 'En desenvolupament',
  },
]

export default function Projectes() {
  return (
    <div className="animate-fadeIn">
      {/* Hero */}
      <section className="relative h-[280px] md:h-[320px] flex items-center justify-center overflow-hidden bg-gradient-to-br from-gray-800 to-gray-900">
        <div className="relative z-10 text-center px-4">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3 drop-shadow-lg">
            Projectes
          </h1>
          <div className="w-16 h-1 bg-white/80 mx-auto rounded-full mb-4" />
          <p className="text-white/80 text-sm max-w-lg mx-auto">
            Aquests son els tres projectes mes importants que he realitzat al llarg dels meus estudis
          </p>
        </div>
      </section>

      {/* Projects List */}
      <section className="py-12 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow duration-300"
              >
                <div className="flex flex-col md:flex-row">
                  {/* Left side with icon */}
                  <div className={`md:w-48 h-32 md:h-auto bg-gradient-to-br ${project.color} flex items-center justify-center flex-shrink-0`}>
                    <project.icon className="w-16 h-16 text-white/90" />
                  </div>
                  
                  {/* Right side with content */}
                  <div className="p-6 flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <h3 className="text-xl font-bold text-gray-800">{project.title}</h3>
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                        project.status === 'Completat' 
                          ? 'bg-green-100 text-green-700' 
                          : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {project.status}
                      </span>
                    </div>
                    <p className="text-sm text-blue-500 font-medium mb-3">{project.subtitle}</p>
                    <p className="text-gray-600 text-sm leading-relaxed mb-4">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, tIndex) => (
                        <span
                          key={tIndex}
                          className="px-3 py-1 bg-gray-100 text-gray-600 text-xs rounded-full font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Portfolio Reference */}
          <div className="mt-12 p-6 bg-blue-50 rounded-xl border border-blue-100">
            <div className="flex items-start gap-4">
              <ExternalLink className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-gray-800 mb-1">Informacio addicional</h3>
                <p className="text-gray-600 text-sm">
                  Per veure mes detalls sobre els projectes i activitats fets a classe, visita la seccio de Activitats o les Classes individuals.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
