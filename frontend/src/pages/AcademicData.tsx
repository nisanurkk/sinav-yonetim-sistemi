
import { useState } from "react";
import { Plus, Download, Upload, X } from "lucide-react";
import { Link } from "react-router-dom";
import DataTable from "../components/DataTable";
import PageHeader from "../components/PageHeader";
import {
  courses,
  students,
  enrollments,
} from "../mocks/academicData";

interface Props {
  type: "courses" | "students" | "enrollments";
}

const configs = {
  courses: {
    title: "Ders Yönetimi",
    description: "Ders ve sınav bilgilerini görüntüleyiniz.",
    columns: [
      "Ders Kodu",
      "Ders Adı",
      "Sınıf",
      "Ders Türü",
      "Süre (dk)",
      "Öğrenci Sayısı",
      "Salon Türü",
    ],
    data: courses,
  },
  students: {
    title: "Öğrenci Yönetimi",
    description: "Öğrenci bilgilerini ve sınıf düzeylerini yönetiniz.",
    columns: [
      "Öğrenci No",
      "Ad Soyad",
      "Sınıf",
      "Durum",
      "Ders Sayısı",
    ],
    data: students,
  },
  enrollments: {
    title: "Ders Kayıtları",
    description: "Normal, alttan ve üstten alınan ders kayıtları.",
    columns: [
      "Öğrenci No",
      "Ad Soyad",
      "Ders Kodu",
      "Ders Adı",
      "Öğrenci Sınıfı",
      "Ders Sınıfı",
      "Kayıt Türü",
    ],
    data: enrollments,
  },
};

export default function AcademicData({ type }: Props) {
  const config = configs[type];

  const [data, setData] = useState<Record<
    string,
    (string | number)[][]
  >>({
    courses,
    students,
    enrollments,
  });

  const [modal, setModal] = useState(false);
  const [values, setValues] = useState<string[]>([]);

  const rows = data[type];

  const download = () => {
    const csv = [
      config.columns,
      ...rows,
    ]
      .map((row) =>
        row
          .map((cell) =>
            `"${String(cell).replace(/"/g, '""')}"`
          )
          .join(";")
      )
      .join("\n");

    const url = URL.createObjectURL(
      new Blob(["\uFEFF", csv], {
        type: "text/csv;charset=utf-8",
      })
    );

    const a = document.createElement("a");
    a.href = url;
    a.download = `${type}_ornek.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const save = () => {
    if (values.some((v) => !v.trim())) {
      alert("Lütfen tüm alanları doldurunuz.");
      return;
    }

    setData((prev) => ({
      ...prev,
      [type]: [...prev[type], values],
    }));

    setModal(false);
  };

  return (
    <div>
      <PageHeader
        title={config.title}
        description={config.description}
        actions={
          <>
            <button
              onClick={download}
              className="flex items-center gap-2 bg-white border border-slate-200 rounded-lg px-4 py-3 text-sm"
            >
              <Download size={17} /> Dışa Aktar
            </button>

            <Link
              to="/import"
              className="flex items-center gap-2 bg-white border border-slate-200 rounded-lg px-4 py-3 text-sm"
            >
              <Upload size={17} /> Excel Aktar
            </Link>

            <button
              onClick={() => {
                setValues(config.columns.map(() => ""));
                setModal(true);
              }}
              className="flex items-center gap-2 bg-[#1c4082] text-white rounded-lg px-4 py-3 text-sm"
            >
              <Plus size={17} /> Yeni Kayıt
            </button>
          </>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
        {(type === "enrollments"
          ? ["Normal", "Alttan", "Üstten"]
          : [1, 2, 3, 4]
        ).map((item) => (
          <div
            key={item}
            className="bg-white rounded-xl border border-slate-100 shadow-sm p-5"
          >
            <p className="text-sm text-slate-500">
              {type === "enrollments"
                ? `${item} Kayıt`
                : `${item}. Sınıf`}
            </p>
            <p className="text-2xl font-bold text-[#1c4082] mt-2">
              {
                rows.filter((r) =>
                  type === "enrollments"
                    ? r[6] === item
                    : Number(r[2]) === item
                ).length
              }
            </p>
          </div>
        ))}
      </div>

      <DataTable
        key={type}
        columns={config.columns}
        rows={rows}
      />

      {modal && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-5">
              <h2 className="text-lg font-bold">Yeni Kayıt</h2>
              <button onClick={() => setModal(false)}>
                <X size={22} />
              </button>
            </div>

            <div className="space-y-3">
              {config.columns.map((column, i) => (
                <div key={column}>
                  <label className="text-sm font-medium">
                    {column}
                  </label>

                  <input
                    value={values[i] || ""}
                    onChange={(e) =>
                      setValues((prev) =>
                        prev.map((v, index) =>
                          index === i ? e.target.value : v
                        )
                      )
                    }
                    className="w-full border border-slate-200 rounded-lg p-2.5 mt-1 text-sm"
                  />
                </div>
              ))}
            </div>

            <button
              onClick={save}
              className="w-full bg-[#1c4082] text-white rounded-lg py-3 mt-5"
            >
              Kaydet
            </button>
          </div>
        </div>
      )}

      <p className="text-xs text-slate-400 mt-4">
        Prototip — Gerçek öğrenci bilgileri kullanılmamaktadır.
      </p>
    </div>
  );
}
