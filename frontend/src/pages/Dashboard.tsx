
import {
  GraduationCap,
  BookOpen,
  School,
  Users,
  CheckCircle2,
  AlertCircle,
  CalendarDays,
  Upload,
  ArrowRight,
  FileText,
  Clock,
} from "lucide-react";
import { Link } from "react-router-dom";

const stats = [
  { label: "Toplam Öğrenci", value: 480, icon: GraduationCap },
  { label: "Toplam Ders", value: 32, icon: BookOpen },
  { label: "Aktif Derslik", value: 8, icon: School },
  { label: "Aktif Gözetmen", value: 14, icon: Users },
];

const stages = [
  "Veri Aktarımı",
  "Planlama",
  "Onay",
  "Yerleştirme",
  "Yayın",
];

const checks = [
  { text: "Öğrenci kayıtları aktarıldı", ready: true },
  { text: "Ders bilgileri tanımlandı", ready: true },
  { text: "Derslik kapasiteleri tanımlandı", ready: true },
  { text: "Akademik takvim oluşturuldu", ready: true },
  { text: "Gözetmen müsaitlikleri eksik", ready: false },
];

export default function Dashboard() {
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#293b4d]">
            Genel Bakış
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Sınav yönetim paneline hoş geldiniz.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-lg px-4 py-3 text-sm">
          <CalendarDays size={18} className="text-[#1c4082]" />
          2026–2027 Güz Dönemi / Vize
        </div>
      </div>

      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="bg-white rounded-xl shadow-sm border border-slate-100 p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm text-slate-500">
                  {stat.label}
                </span>
                <div className="bg-blue-50 text-[#1c4082] p-3 rounded-lg">
                  <Icon size={22} />
                </div>
              </div>
              <p className="text-3xl font-bold text-[#1c4082] mt-3">
                {stat.value}
              </p>
              <p className="text-xs text-slate-400 mt-2">
                Aktif sınav dönemi
              </p>
            </div>
          );
        })}
      </div>

      <section className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-lg font-semibold">
          Sınav Dönemi Hazırlık Süreci
        </h2>
        <div className="w-10 h-0.5 bg-[#1c4082] mt-2 mb-7" />

        <div className="flex flex-wrap justify-between items-start gap-4">
          {stages.map((stage, i) => (
            <div
              key={stage}
              className="flex flex-1 min-w-[80px] flex-col items-center relative"
            >
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                  i === 0
                    ? "bg-green-600 text-white"
                    : i === 1
                      ? "bg-[#1c4082] text-white"
                      : "bg-slate-100 text-slate-400"
                }`}
              >
                {i === 0 ? <CheckCircle2 size={21} /> : i + 1}
              </div>
              <p className="text-xs text-center mt-3 font-medium">
                {stage}
              </p>
            </div>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 xl:grid-cols-5 gap-5">
        <section className="xl:col-span-3 bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-lg font-semibold">
            Hazırlık Durumu
          </h2>
          <div className="w-10 h-0.5 bg-[#1c4082] mt-2 mb-5" />

          <div className="space-y-4">
            {checks.map((check) => (
              <div key={check.text} className="flex items-center gap-3">
                {check.ready ? (
                  <CheckCircle2
                    size={20}
                    className="text-green-600"
                  />
                ) : (
                  <AlertCircle
                    size={20}
                    className="text-amber-500"
                  />
                )}
                <span className="text-sm">{check.text}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="xl:col-span-2 bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-lg font-semibold">
            Hızlı İşlemler
          </h2>
          <div className="w-10 h-0.5 bg-[#1c4082] mt-2 mb-5" />

          <div className="space-y-3">
            <Link
              to="/planning"
              className="flex items-center gap-3 bg-[#1c4082] hover:bg-[#16346b] text-white p-3 rounded-lg text-sm"
            >
              <CalendarDays size={19} />
              <span className="flex-1">Sınav Programı Oluştur</span>
              <ArrowRight size={16} />
            </Link>

            <Link
              to="/import"
              className="flex items-center gap-3 bg-slate-50 hover:bg-blue-50 p-3 rounded-lg text-sm"
            >
              <Upload size={19} />
              <span className="flex-1">Excel Verisi Aktar</span>
              <ArrowRight size={16} />
            </Link>

            <Link
              to="/schedule"
              className="flex items-center gap-3 bg-slate-50 hover:bg-blue-50 p-3 rounded-lg text-sm"
            >
              <FileText size={19} />
              <span className="flex-1">Mevcut Programı Gör</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </section>
      </div>

      <section className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-lg font-semibold">
          Aktif Sınav Dönemi
        </h2>

        <div className="w-10 h-0.5 bg-[#1c4082] mt-2 mb-5" />

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 text-sm">
          <div>
            <p className="text-slate-500">Akademik Yıl</p>
            <p className="font-semibold mt-1">2026–2027</p>
          </div>
          <div>
            <p className="text-slate-500">Sınav Türü</p>
            <p className="font-semibold mt-1">Ara Sınav (Vize)</p>
          </div>
          <div>
            <p className="text-slate-500">Tarih Aralığı</p>
            <p className="font-semibold mt-1">02.11 – 07.11.2026</p>
          </div>
          <div>
            <p className="text-slate-500">Program Durumu</p>
            <span className="inline-flex items-center gap-1 bg-amber-50 text-amber-700 rounded-md px-2 py-1 mt-1">
              <Clock size={14} /> Taslak
            </span>
          </div>
        </div>
      </section>

      <p className="text-xs text-slate-400">
        Prototip ortamı — Gösterilen veriler temsilidir.
      </p>
    </div>
  );
}
