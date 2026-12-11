
import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  CalendarDays,
  X,
  Info,
} from "lucide-react";
import PageHeader from "../components/PageHeader";

const categories = [
  { name: "Uygun Gün", color: "bg-white" },
  { name: "ÖSYM Sınavı", color: "bg-red-100" },
  { name: "Açık Öğretim Sınavı", color: "bg-orange-100" },
  { name: "Resmî Tatil", color: "bg-red-100" },
  { name: "Komisyon Tarafından Kapalı", color: "bg-red-100" },
];

interface DayRule {
  type: string;
  note: string;
}

export default function AcademicCalendar() {
  const [month, setMonth] = useState(10);
  const [year, setYear] = useState(2026);
  const [selected, setSelected] = useState("");
  const [type, setType] = useState("Uygun Gün");
  const [note, setNote] = useState("");

  const [rules, setRules] = useState<Record<string, DayRule>>({});

  const days = new Date(year, month + 1, 0).getDate();
  const offset = (new Date(year, month, 1).getDay() + 6) % 7;

  const monthName = new Date(year, month).toLocaleDateString(
    "tr-TR",
    { month: "long", year: "numeric" }
  );

  const changeMonth = (direction: number) => {
    const date = new Date(year, month + direction, 1);
    setYear(date.getFullYear());
    setMonth(date.getMonth());
  };

  const openDay = (key: string) => {
    setSelected(key);
    setType(rules[key]?.type || "Uygun Gün");
    setNote(rules[key]?.note || "");
  };

  const saveRule = () => {
    setRules((prev) => ({
      ...prev,
      [selected]: { type, note },
    }));
    setSelected("");
  };

  return (
    <div>
      <PageHeader
        title="Akademik Takvim"
        description="Sınav yapılabilecek günleri ve takvim kısıtlamalarını belirleyiniz."
      />

      <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 flex items-start gap-3 mb-5 text-sm text-[#1c4082]">
        <Info size={20} className="shrink-0" />
        <p>
          ÖSYM sınav günleri ve resmî tatiller kapalı günlerdir.
          Açık öğretim sınavları ve hafta sonları öncelikli
          olarak kullanılmaz.
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-5">
        <div className="flex items-center justify-between mb-5">
          <button
            onClick={() => changeMonth(-1)}
            className="border border-slate-200 p-2 rounded-lg"
          >
            <ChevronLeft size={20} />
          </button>

          <h2 className="flex items-center gap-2 text-lg font-bold capitalize">
            <CalendarDays
              size={21}
              className="text-[#1c4082]"
            />
            {monthName}
          </h2>

          <button
            onClick={() => changeMonth(1)}
            className="border border-slate-200 p-2 rounded-lg"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        <div className="grid grid-cols-7 gap-2">
          {["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"].map(
            (d) => (
              <div
                key={d}
                className="text-center text-sm font-semibold py-3 text-[#1c4082]"
              >
                {d}
              </div>
            )
          )}

          {Array.from({ length: offset }).map((_, i) => (
            <div key={`empty-${i}`} />
          ))}

          {Array.from({ length: days }).map((_, i) => {
            const day = i + 1;

            const key = `${year}-${String(month + 1).padStart(
              2,
              "0"
            )}-${String(day).padStart(2, "0")}`;

            const weekend = (i + offset) % 7 >= 5;

            const inPeriod =
              year === 2026 &&
              month === 10 &&
              day >= 2 &&
              day <= 7;

            const rule = rules[key];

            let color = weekend
              ? "bg-amber-50"
              : inPeriod
                ? "bg-blue-50"
                : "bg-white";

            if (rule && rule.type !== "Uygun Gün") {
              color =
                categories.find((c) => c.name === rule.type)
                  ?.color || color;
            }

            return (
              <button
                key={key}
                onClick={() => openDay(key)}
                className={`${color} border border-slate-200 rounded-lg min-h-24 text-left p-3 hover:border-blue-500`}
              >
                <span className="font-semibold text-sm">
                  {day}
                </span>

                {rule && rule.type !== "Uygun Gün" ? (
                  <p className="text-[11px] text-slate-600 mt-2">
                    {rule.type}
                  </p>
                ) : inPeriod ? (
                  <p className="text-[11px] text-[#1c4082] mt-2">
                    Sınav dönemi
                  </p>
                ) : weekend ? (
                  <p className="text-[11px] text-amber-700 mt-2">
                    Hafta sonu
                  </p>
                ) : null}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap gap-5 mt-6 text-xs">
          {[
            ["bg-blue-100", "Sınav dönemi"],
            ["bg-red-100", "Kapalı gün"],
            ["bg-orange-100", "Açık öğretim uyarısı"],
            ["bg-amber-100", "Hafta sonu"],
          ].map(([color, label]) => (
            <div key={label} className="flex items-center gap-2">
              <span
                className={`w-4 h-4 rounded border border-slate-200 ${color}`}
              />
              {label}
            </div>
          ))}
        </div>
      </div>

      {selected && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl p-6 w-full max-w-md">
            <div className="flex justify-between items-center mb-5">
              <h2 className="font-bold text-lg">Gün Ayarları</h2>

              <button onClick={() => setSelected("")}>
                <X size={21} />
              </button>
            </div>

            <p className="text-sm text-slate-500 mb-4">
              Seçilen tarih: {selected}
            </p>

            <label className="text-sm font-medium">
              Gün Durumu
            </label>

            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full border border-slate-200 rounded-lg p-3 mt-2"
            >
              {categories.map((c) => (
                <option key={c.name}>{c.name}</option>
              ))}
            </select>

            <label className="block text-sm mt-4 mb-2">
              Açıklama
            </label>

            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Ek açıklama giriniz..."
              className="w-full border border-slate-200 rounded-lg p-3 text-sm"
              rows={3}
            />

            <button
              onClick={saveRule}
              className="w-full bg-[#1c4082] text-white rounded-lg py-3 mt-4"
            >
              Kaydet
            </button>
          </div>
        </div>
      )}

      <p className="text-xs text-slate-400 mt-4">
        Prototip — Takvim kısıtlamaları elle tanımlanmaktadır.
      </p>
    </div>
  );
}
