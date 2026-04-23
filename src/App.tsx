import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import SobreMi from './pages/SobreMi'
import Projectes from './pages/Projectes'
import CercaFeina from './pages/CercaFeina'
import Activitats from './pages/Activitats'
import ClassPage from './pages/ClassPage'
import Estudis from './pages/Estudis'

const classData = [
  {
    id: 'muntatge',
    title: 'Muntatge i Manteniment',
    description: 'En aquestes classes, en general, he apres tecniques per reparar i mantenir equips informatics, processos i gestio del manteniment.',
    image: '/class-muntatge.jpg',
    activities: [
      { name: 'Diagnostic d\'avaries', image: '/act-diagn.jpg' },
      { name: 'Estudi de la BIOS', image: '/act-bios.jpg' },
      { name: 'Placa Base i Components Compatibles', image: '/act-placa.jpg' },
    ]
  },
  {
    id: 'so',
    title: 'Sistemes Operatius',
    description: 'En aquestes classes en general he apres a utilitzar maquines virtuals, utilitzar sistemes operatius com Windows i Ubuntu com tambe a fer servir el seu llenguatge.',
    image: '/class-so.jpg',
    activities: [
      { name: 'Instal·lacio de Windows Server', image: '/act-winserver.jpg' },
      { name: 'Fitxers y Permisos en Linux', image: '/act-linux.jpg' },
      { name: 'GPO\'s', image: '/act-gpo.jpg' },
    ]
  },
  {
    id: 'ofimatiques',
    title: 'Aplicacions Ofimatiques',
    description: 'En aquestes classes en general he apres a fer servir aplicacions com Word, Excel, Power Point, Access i tambe a gestionar una empresa.',
    image: '/class-ofimatiques.jpg',
    activities: [
      { name: 'Word', image: '/act-word.jpg' },
      { name: 'Excel', image: '/act-excel.jpg' },
      { name: 'Thunderbird', image: '/act-thunderbird.jpg' },
    ]
  },
  {
    id: 'soxarxa',
    title: 'Sistemes Operatius en Xarxa',
    description: 'En aquestes classes en general he apres rols com poden arribar a ser DNS, DHCP i Active Directory.',
    image: '/class-serveixarxa.jpg',
    activities: [
      { name: 'Active Directory', image: '/act-ad.jpg' },
      { name: 'DHCP', image: '/act-dhcp.jpg' },
      { name: 'DNS', image: '/act-dns.jpg' },
    ]
  },
  {
    id: 'xarxes',
    title: 'Xarxes Locals',
    description: 'En aquestes classes, en general, he apres a crear mapes logics i fisics de Xarxa i tambe a configurar des de terminals les seves interficies.',
    image: '/class-xarxes.jpg',
    activities: [
      { name: 'Xarxes Logiques', image: '/act-xarxeslog.jpg' },
      { name: 'Xarxes Xisiques', image: '/act-sweethome.jpg' },
      { name: 'Sweet Home 3D', image: '/act-sweethome.jpg' },
    ]
  },
  {
    id: 'seguretat',
    title: 'Seguretat Informatica',
    description: 'En aquestes classes he apres en general els tipus de contrasenyes i els seus usos, tipus de Sistemes Biometrics i el funcionament d\'un SAI.',
    image: '/class-seguretat.jpg',
    activities: [
      { name: 'Contrasenyes', image: '/act-contrasenyes.jpg' },
      { name: 'SAI\'s', image: '/act-sai.jpg' },
      { name: 'Sistemes Biometrics', image: '/act-biomet.jpg' },
    ]
  },
]

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home classData={classData} />} />
        <Route path="/sobre-mi" element={<SobreMi />} />
        <Route path="/projectes" element={<Projectes />} />
        <Route path="/cerca-feina" element={<CercaFeina />} />
        <Route path="/activitats" element={<Activitats />} />
        <Route path="/estudis" element={<Estudis />} />
        {classData.map((cls) => (
          <Route
            key={cls.id}
            path={`/classe/${cls.id}`}
            element={<ClassPage cls={cls} />}
          />
        ))}
      </Route>
    </Routes>
  )
}
