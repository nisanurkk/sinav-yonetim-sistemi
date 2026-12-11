import { useEffect, useMemo, useState } from "react";
import { Outlet, NavLink, useLocation } from "react-router-dom";
import { ChevronDown, ChevronRight, UserRound, LogOut } from "lucide-react";

const menus = [
  { name: "Ana Sayfa", path: "/dashboard" },
  { name: "Sınav Dönemleri", children: [
    { name: "Dönem Yönetimi", path: "/periods" },
    { name: "Akademik Takvim", path: "/calendar" },
  ]},
  { name: "Veri Yönetimi", children: [
    { name: "Dersler", path: "/courses" },
    { name: "Öğrenciler", path: "/students" },
    { name: "Ders Kayıtları", path: "/enrollments" },
    { name: "Excel Veri Aktarımı", path: "/import" },
  ]},
  { name: "Derslikler ve Laboratuvarlar", children: [
    { name: "Derslik Listesi", path: "/rooms" },
    { name: "Oturma Düzenleri", path: "/room-layouts" },
    { name: "Derslik Müsaitlikleri", path: "/room-availability" },
  ]},
  { name: "Gözetmenler", children: [
    { name: "Gözetmen Listesi", path: "/invigilators" },
    { name: "Müsaitlik Beyanları", path: "/availability" },
    { name: "Görev Dağılımı", path: "/assignments" },
  ]},
  { name: "Sınav Planlama", children: [
    { name: "Program Oluşturma", path: "/planning" },
    { name: "SIKI / ESNEK Karşılaştırma", path: "/comparison" },
    { name: "Sınav Programı", path: "/schedule" },
    { name: "Çakışma Kontrolü", path: "/conflicts" },
  ]},
  { name: "Öğrenci Yerleştirme", children: [
    { name: "Yerleştirme Oluştur", path: "/placement" },
    { name: "Salon Yerleşim Planları", path: "/seating" },
    { name: "Öğrenci Listeleri", path: "/placement-lists" },
  ]},
  { name: "Onay ve Yayın", children: [
    { name: "Onay Süreci", path: "/approval" },
    { name: "Yayınlama", path: "/publishing" },
    { name: "Program Sürümleri", path: "/versions" },
  ]},
  { name: "Raporlar ve Çıktılar", path: "/reports" },
  { name: "İşlem Geçmişi", path: "/history" },
  { name: "Ayarlar", path: "/settings" },
];

const titleByPath: Record<string, string> = Object.fromEntries(
  menus.flatMap((m: any) => m.children ? m.children.map((c: any) => [c.path, c.name]) : [[m.path, m.name]])
);

export default function DashboardLayout() {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [expanded, setExpanded] = useState<string[]>([]);
  const pageTitle = titleByPath[location.pathname] || "Ana Sayfa";
  const activeGroup = useMemo(() => menus.find((m: any) => m.children?.some((c: any) => c.path === location.pathname))?.name, [location.pathname]);
  useEffect(() => { if (activeGroup) setExpanded((old) => old.includes(activeGroup) ? old : [...old, activeGroup]); }, [activeGroup]);
  const toggle = (name: string) => setExpanded((old) => old.includes(name) ? old.filter(x => x !== name) : [...old, name]);

  return <div id="selcuk-kurumsal-taslak" className="kurumsal-uygulama">
    <header className="kurum-basligi">
      <img className="resmi-logo" src="/selcuk-amblem.png" alt="Selçuk Üniversitesi amblemi" />
      <div className="kurum-yazilari">
        <div className="universite-adi">SELÇUK ÜNİVERSİTESİ</div>
        <div className="fakulte-adi">Teknoloji Fakültesi</div>
        <div className="bolum-adi">Bilgisayar Mühendisliği Bölümü</div>
        <div className="sistem-basligi">Sınav Programı Hazırlama ve Öğrenci Yerleştirme Sistemi</div>
      </div>
      <div className="hesap-alani">
        <span className="profil-etiketi">Kullanıcı profili</span>
        <div className="hesap-kullanici"><UserRound size={15}/> Komisyon</div>
        <NavLink to="/login" className="cikis-link"><LogOut size={13}/> Çıkış</NavLink>
      </div>
    </header>

    <div className={`yerlesim ${sidebarOpen ? "menu-acik" : "menu-kapali"}`}>
      {sidebarOpen && <aside className="sol-menu">
        <div className="menu-basligi">BÖLÜM MENÜSÜ</div>
        <nav className="menu-govdesi" aria-label="Bölüm menüsü">
          {menus.map((item: any) => item.children ? <section className="acilir-menu" key={item.name}>
            <button className={`menu-satiri menu-grup ${activeGroup === item.name ? "grup-aktif" : ""}`} onClick={() => toggle(item.name)}>
              <span>{item.name}</span>{expanded.includes(item.name) ? <ChevronDown size={15}/> : <ChevronRight size={15}/>}
            </button>
            {expanded.includes(item.name) && <div className="alt-menu">{item.children.map((child: any) => <NavLink key={child.path} to={child.path} className={({isActive}) => `menu-satiri ${isActive ? "menu-aktif" : ""}`}>{child.name}</NavLink>)}</div>}
          </section> : <NavLink key={item.path} to={item.path} className={({isActive}) => `menu-satiri ${isActive ? "menu-aktif" : ""}`}>{item.name}</NavLink>)}
        </nav>
      </aside>}
      <main className="calisma-alani">
        <div className="calisma-ust-satir"><div className="konum"><span>Sınav Sistemi</span><span>/</span><span>{pageTitle}</span></div><button className="menu-toggle" onClick={() => setSidebarOpen(v => !v)} aria-label="Menüyü aç veya kapat">☰</button></div>
        <h1 className="sayfa-basligi">{pageTitle}</h1>
        <div className="baslik-cizgisi" />
        <div className="sayfa-icerigi"><Outlet /></div>
      </main>
    </div>
    <footer className="kurumsal-altbilgi">
      <div><div className="altbilgi-kurum">Selçuk Üniversitesi</div><div className="altbilgi-bolum">Teknoloji Fakültesi · Bilgisayar Mühendisliği Bölümü</div></div>
      <div className="altbilgi-adres">Alaeddin Keykubat Yerleşkesi<br/>Selçuklu / Konya</div>
    </footer>
  </div>;
}
