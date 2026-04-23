import { useState } from 'react'
import { Outlet, Link, useLocation } from 'react-router-dom'
import { Menu, X, ChevronDown, ChevronUp, Home, User, Briefcase, FolderOpen, GraduationCap, BookOpen, Layers } from 'lucide-react'

const navItems = [
  { path: '/', label: 'Inici', icon: Home },
  { path: '/sobre-mi', label: 'Sobre Mi', icon: User },
  { path: '/projectes', label: 'Projectes', icon: Layers },
  { path: '/cerca-feina', label: 'Cerca de Feina', icon: Briefcase },
  { path: '/activitats', label: 'Activitats', icon: FolderOpen },
  { path: '/estudis', label: 'Els Meus Estudis', icon: GraduationCap },
]

const classItems = [
  { path: '/classe/muntatge', label: 'Muntatge i Manteniment' },
  { path: '/classe/so', label: 'Sistemes Operatius' },
  { path: '/classe/ofimatiques', label: 'Aplicacions Ofimatiques' },
  { path: '/classe/soxarxa', label: 'Sistemes Operatius en Xarxa' },
  { path: '/classe/xarxes', label: 'Xarxes Locals' },
  { path: '/classe/seguretat', label: 'Seguretat Informatica' },
]

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [classesOpen, setClassesOpen] = useState(false)
  const location = useLocation()

  const isActive = (path: string) => location.pathname === path

  return (
    <div className="min-h-screen bg-white">
      {/* Top Navigation Bar */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="p-2 rounded-md hover:bg-gray-100 transition-colors"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5 text-gray-700" />
            </button>
            <Link to="/" className="text-sm font-semibold text-gray-800 tracking-wide">
              Kilian Rodriguez
            </Link>
          </div>
        </div>
      </header>

      {/* Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-50"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 bottom-0 w-72 bg-white z-50 shadow-xl transform transition-transform duration-300 ease-in-out ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between p-4 border-b border-gray-100">
          <span className="font-semibold text-gray-800">Menu</span>
          <button
            onClick={() => setSidebarOpen(false)}
            className="p-2 rounded-md hover:bg-gray-100 transition-colors"
            aria-label="Close menu"
          >
            <X className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        <nav className="p-4 space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setSidebarOpen(false)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                isActive(item.path)
                  ? 'bg-blue-50 text-blue-600'
                  : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </Link>
          ))}

          {/* Classes Dropdown */}
          <div>
            <button
              onClick={() => setClassesOpen(!classesOpen)}
              className="flex items-center justify-between w-full px-3 py-2.5 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-colors"
            >
              <div className="flex items-center gap-3">
                <BookOpen className="w-4 h-4" />
                Classes
              </div>
              {classesOpen ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </button>
            {classesOpen && (
              <div className="ml-6 mt-1 space-y-1">
                {classItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setSidebarOpen(false)}
                    className={`block px-3 py-2 rounded-md text-sm transition-colors ${
                      isActive(item.path)
                        ? 'bg-blue-50 text-blue-600'
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="pt-14">
        <Outlet />
      </main>
    </div>
  )
}
