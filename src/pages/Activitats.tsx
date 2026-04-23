import { FolderOpen, Code, Server, Network, Shield, Cpu } from 'lucide-react'

const projects = [
  {
    title: 'NULL-LAB',
    description: 'Practiques de laboratori amb entorns virtuals i servidors.',
    icon: Server,
    color: 'from-blue-400 to-blue-600',
  },
  {
    title: 'Configuracio Xarxa Local',
    description: 'Disseny i implementacio de xarxes locals per a petites empreses.',
    icon: Network,
    color: 'from-green-400 to-green-600',
  },
  {
    title: 'Seguretat Informatica',
    description: 'Implementacio de politiques de seguretat i auditoria de sistemes.',
    icon: Shield,
    color: 'from-red-400 to-red-600',
  },
  {
    title: 'Muntatge de Servidors',
    description: 'Assemblatge i configuracio de maquinari servidor.',
    icon: Cpu,
    color: 'from-purple-400 to-purple-600',
  },
  {
    title: 'Desenvolupament Web',
    description: 'Creacio de pagines web amb tecnologies modernes.',
    icon: Code,
    color: 'from-orange-400 to-orange-600',
  },
  {
    title: 'Gestio de Projectes',
    description: 'Planificacio i gestio de projectes informatics.',
    icon: FolderOpen,
    color: 'from-teal-400 to-teal-600',
  },
]

export default function Activitats() {
  return (
    <div className="animate-fadeIn">
      {/* Hero */}
      <section className="relative h-[280px] md:h-[320px] flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-500 to-blue-700">
        <div className="relative z-10 text-center px-4">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3 drop-shadow-lg">
            Activitats
          </h1>
          <div className="w-16 h-1 bg-white/80 mx-auto rounded-full mb-4" />
          <p className="text-white/90 text-sm max-w-md mx-auto">
            Aqui hi ha tot els projectes relacionats amb la informatica que he realitzat
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-12 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow-md border border-gray-100 p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${project.color} flex items-center justify-center mb-4`}>
                  <project.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {project.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
