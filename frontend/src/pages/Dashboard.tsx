
import {
  CalendarDays,
  CheckCircle2,
  Clock,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";

const periods = [
  {
    name: "Güz Dönemi",
    key: "guz",
    exams: [
      { name: "Vize", key: "vize", completed: false },
      { name: "Final", key: "final", completed: false },
      { name: "Bütünleme", key: "butunleme", completed: false },
    ],
  },
  {
    name: "Bahar Dönemi",
    key: "bahar",
    exams: [
      { name: "Vize", key: "vize", completed: false },
      { name: "Final", key: "final", completed: false },
      { name: "Bütünleme", key: "butunleme", completed: false },
    ],
  },
];

export default function Dashboard() {
  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#293b4d]">
            Sınav Yönetimi
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Akademik yılın sınav süreçlerini buradan yönetin.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-lg px-4 py-3 text-sm font-medium">
          <CalendarDays size={19} className="text-[#1c4082]" />
          2026–2027 Akademik Yılı
        </div>
      </div>

      {periods.map((period) => (
        <section
          key={period.key}
          className="bg-white rounded-xl border border-slate-100 shadow-sm p-6"
        >
          <h2 className="text-lg font-semibold text-[#293b4d] mb-5">
            {period.name}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {period.exams.map((exam) => (
              <Link
                key={`${period.key}-${exam.key}`}
                to={`/planning?term=${period.key}&type=${exam.key}`}
                className={`group flex items-center justify-between gap-3 rounded-xl border p-5 transition-colors ${
                  exam.completed
                    ? "bg-green-50 border-green-200 hover:bg-green-100"
                    : "bg-slate-50 border-slate-200 hover:border-[#1c4082] hover:bg-blue-50"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`p-3 rounded-lg ${
                      exam.completed
                        ? "bg-green-100 text-green-700"
                        : "bg-blue-100 text-[#1c4082]"
                    }`}
                  >
                    <CalendarDays size={22} />
                  </div>

                  <div>
                    <h3 className="font-semibold text-[#293b4d]">
                      {exam.name}
                    </h3>

                    <div
                      className={`flex items-center gap-1.5 text-xs mt-1 ${
                        exam.completed
                          ? "text-green-700"
                          : "text-slate-500"
                      }`}
                    >
                      {exam.completed ? (
                        <>
                          <CheckCircle2 size={14} />
                          Tamamlandı
                        </>
                      ) : (
                        <>
                          <Clock size={14} />
                          Henüz tamamlanmadı
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <ArrowRight
                  size={19}
                  className="text-slate-400 group-hover:text-[#1c4082] transition-colors"
                />
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
