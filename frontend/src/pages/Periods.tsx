
import { useState } from "react";
import { Plus, X, CalendarDays, Pencil } from "lucide-react";
import PageHeader from "../components/PageHeader";

interface ExamPeriod {
  id: number;
  year: string;
  term: string;
  type: string;
  start: string;
  end: string;
  status: string;
}

const initialPeriods: ExamPeriod[] = [
  {
    id: 1,
    year: "2026-2027",
    term: "Güz",
    type: "Vize",
    start: "2026-11-02",
    end: "2026-11-07",
    status: "Aktif",
  },
  {
    id: 2,
    year: "2026-2027",
    term: "Güz",
    type: "Final",
    start: "2027-01-04",
    end: "2027-01-15",
    status: "Taslak",
  },
  {
    id: 3,
    year: "2025-2026",
    term: "Bahar",
    type: "Final",
    start: "2026-06-01",
    end: "2026-06-12",
    status: "Tamamlandı",
  },
];

const emptyForm: ExamPeriod = {
  id: 0,
  year: "2026-2027",
  term: "Güz",
  type: "Vize",
  start: "",
  end: "",
  status: "Taslak",
};

export default function Periods() {
  const [periods, setPeriods] = useState(initialPeriods);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState<ExamPeriod>(emptyForm);

  const fieldClass =
    "w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm bg-white outline-none focus:border-blue-500";

  const save = () => {
    if (!form.year || !form.start || !form.end) {
      alert("Lütfen zorunlu alanları doldurunuz.");
      return;
    }

    if (form.end < form.start) {
      alert("Bitiş tarihi başlangıçtan önce olamaz.");
      return;
    }

    setPeriods((prev) =>
      form.id
        ? prev.map((p) => (p.id === form.id ? form : p))
        : [...prev, { ...form, id: Date.now() }]
    );

    setModal(false);
  };

  return (
    <div>
      <PageHeader
        title="Sınav Dönemleri"
        description="Akademik yıl ve sınav dönemlerini yönetiniz."
        actions={
          <button
            onClick={() => {
              setForm({ ...emptyForm });
              setModal(true);
            }}
            className="flex items-center gap-2 bg-[#1c4082] text-white px-4 py-3 rounded-lg text-sm"
          >
            <Plus size={18} /> Yeni Dönem
          </button>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        {["Aktif", "Taslak", "Tamamlandı"].map((status) => (
          <div
            key={status}
            className="bg-white rounded-xl shadow-sm p-5 border border-slate-100"
          >
            <CalendarDays
              size={23}
              className="text-[#1c4082] mb-3"
            />
            <p className="text-sm text-slate-500">
              {status} Dönemler
            </p>
            <p className="text-3xl font-bold text-[#1c4082] mt-2">
              {periods.filter((p) => p.status === status).length}
            </p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-x-auto">
        <table className="w-full text-sm text-left whitespace-nowrap">
          <thead className="bg-[#f0f4fa] text-[#1c4082]">
            <tr>
              {[
                "Akademik Yıl",
                "Dönem",
                "Sınav Türü",
                "Başlangıç",
                "Bitiş",
                "Durum",
                "İşlem",
              ].map((item) => (
                <th key={item} className="p-4">
                  {item}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {periods.map((p) => (
              <tr
                key={p.id}
                className="border-b border-slate-100"
              >
                <td className="p-4 font-medium">{p.year}</td>
                <td className="p-4">{p.term}</td>
                <td className="p-4">{p.type}</td>
                <td className="p-4">{p.start}</td>
                <td className="p-4">{p.end}</td>
                <td className="p-4">
                  <span
                    className={`px-3 py-1.5 rounded-full text-xs ${
                      p.status === "Aktif"
                        ? "bg-green-50 text-green-700"
                        : p.status === "Taslak"
                          ? "bg-amber-50 text-amber-700"
                          : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {p.status}
                  </span>
                </td>
                <td className="p-4">
                  <button
                    onClick={() => {
                      setForm({ ...p });
                      setModal(true);
                    }}
                    className="text-[#1c4082] hover:bg-blue-50 p-2 rounded"
                  >
                    <Pencil size={17} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl w-full max-w-lg shadow-xl p-6">
            <div className="flex justify-between items-center mb-5">
              <h2 className="text-lg font-bold">
                {form.id ? "Dönemi Düzenle" : "Yeni Sınav Dönemi"}
              </h2>

              <button onClick={() => setModal(false)}>
                <X size={22} />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium">
                  Akademik Yıl
                </label>
                <input
                  className={fieldClass}
                  value={form.year}
                  onChange={(e) =>
                    setForm({ ...form, year: e.target.value })
                  }
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm">Dönem</label>
                  <select
                    className={fieldClass}
                    value={form.term}
                    onChange={(e) =>
                      setForm({ ...form, term: e.target.value })
                    }
                  >
                    <option>Güz</option>
                    <option>Bahar</option>
                  </select>
                </div>

                <div>
                  <label className="text-sm">Sınav Türü</label>
                  <select
                    className={fieldClass}
                    value={form.type}
                    onChange={(e) =>
                      setForm({ ...form, type: e.target.value })
                    }
                  >
                    <option>Vize</option>
                    <option>Final</option>
                    <option>Bütünleme</option>
                  </select>
                </div>

                <div>
                  <label className="text-sm">Başlangıç</label>
                  <input
                    type="date"
                    className={fieldClass}
                    value={form.start}
                    onChange={(e) =>
                      setForm({ ...form, start: e.target.value })
                    }
                  />
                </div>

                <div>
                  <label className="text-sm">Bitiş</label>
                  <input
                    type="date"
                    className={fieldClass}
                    value={form.end}
                    onChange={(e) =>
                      setForm({ ...form, end: e.target.value })
                    }
                  />
                </div>
              </div>

              <div>
                <label className="text-sm">Durum</label>
                <select
                  className={fieldClass}
                  value={form.status}
                  onChange={(e) =>
                    setForm({ ...form, status: e.target.value })
                  }
                >
                  <option>Taslak</option>
                  <option>Aktif</option>
                  <option>Tamamlandı</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setModal(false)}
                className="px-4 py-2 border rounded-lg border-slate-200"
              >
                İptal
              </button>

              <button
                onClick={save}
                className="px-5 py-2 bg-[#1c4082] text-white rounded-lg"
              >
                Kaydet
              </button>
            </div>
          </div>
        </div>
      )}

      <p className="text-xs text-slate-400 mt-4">
        Prototip — Vize dışındaki tarihler örnek olarak tanımlanmıştır.
      </p>
    </div>
  );
}
