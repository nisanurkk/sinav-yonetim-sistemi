
import { useState } from "react";
import {
  UploadCloud,
  FileSpreadsheet,
  Download,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";
import PageHeader from "../components/PageHeader";
import DataTable from "../components/DataTable";

export default function ExcelImport() {
  const [type, setType] = useState("Öğrenci ve Ders Kayıtları");
  const [fileName, setFileName] = useState("");
  const [stage, setStage] = useState(1);

  const downloadTemplate = () => {
    const text =
      type === "Öğrenci ve Ders Kayıtları"
        ? "YIL;BOL;DERSNO;SUBENO;DERSAD;SNF;OGRNO;AD;SOYAD"
        : type === "Ders Bilgileri"
          ? "DERSNO;DERSAD;SINIF;SURE;TUR"
          : "OGRNO;DERSNO";

    const url = URL.createObjectURL(
      new Blob(["\uFEFF", text], {
        type: "text/csv;charset=utf-8",
      })
    );

    const a = document.createElement("a");
    a.href = url;
    a.download = "ornek_veri_sablonu.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div>
      <PageHeader
        title="Excel Veri Aktarımı"
        description="Sınav dönemine ait verileri dosya üzerinden sisteme aktarınız."
      />

      <div className="bg-white rounded-xl p-6 shadow-sm mb-5">
        <div className="flex flex-wrap justify-between gap-4">
          {[
            "Dosya Seçimi",
            "Önizleme",
            "Doğrulama",
            "Aktarım",
          ].map((item, i) => (
            <div
              key={item}
              className="flex flex-1 min-w-24 items-center flex-col"
            >
              <div
                className={`w-10 h-10 flex items-center justify-center rounded-full font-semibold ${
                  stage > i + 1
                    ? "bg-green-600 text-white"
                    : stage === i + 1
                      ? "bg-[#1c4082] text-white"
                      : "bg-slate-100 text-slate-400"
                }`}
              >
                {stage > i + 1 ? (
                  <CheckCircle2 size={21} />
                ) : (
                  i + 1
                )}
              </div>

              <p className="mt-3 text-sm">{item}</p>
            </div>
          ))}
        </div>
      </div>

      {stage === 1 && (
        <div className="bg-white rounded-xl p-6 shadow-sm space-y-5">
          <div>
            <label className="text-sm font-medium">
              Veri Türü
            </label>

            <select
              value={type}
              onChange={(e) => {
                setType(e.target.value);
                setFileName("");
              }}
              className="block border border-slate-200 rounded-lg px-4 py-3 mt-2 w-full max-w-md"
            >
              <option>Öğrenci ve Ders Kayıtları</option>
              <option>Ders Bilgileri</option>
              <option>Bütünleme Öğrencileri</option>
            </select>
          </div>

          <button
            onClick={downloadTemplate}
            className="text-[#1c4082] flex items-center gap-2 text-sm font-medium"
          >
            <Download size={18} /> Örnek şablonu indir (CSV)
          </button>

          <label className="flex flex-col items-center border-2 border-dashed border-slate-300 rounded-xl p-12 cursor-pointer hover:bg-blue-50">
            <UploadCloud
              size={44}
              className="text-[#1c4082] mb-3"
            />

            <span className="font-semibold">
              Excel dosyası seçiniz
            </span>

            <span className="text-sm text-slate-400 mt-2">
              .xlsx dosyaları
            </span>

            <input
              type="file"
              accept=".xlsx"
              className="hidden"
              onChange={(e) =>
                setFileName(e.target.files?.[0]?.name || "")
              }
            />
          </label>

          {fileName && (
            <div className="flex items-center gap-3 bg-green-50 text-green-700 p-4 rounded-lg">
              <FileSpreadsheet size={22} />
              {fileName}
            </div>
          )}

          <div className="flex flex-wrap justify-end gap-3">
            <button
              onClick={() => {
                setFileName("ornek_veriler.xlsx");
                setStage(2);
              }}
              className="border border-slate-200 rounded-lg px-5 py-3 text-sm"
            >
              Örnek Veri ile Dene
            </button>

            <button
              disabled={!fileName}
              onClick={() => setStage(2)}
              className="bg-[#1c4082] text-white rounded-lg px-5 py-3 text-sm disabled:opacity-40"
            >
              Önizle
            </button>
          </div>
        </div>
      )}

      {stage === 2 && (
        <div className="space-y-4">
          <div className="bg-amber-50 text-amber-800 rounded-lg p-4 text-sm">
            Prototip önizlemesi: Seçilen dosya henüz
            okunmamaktadır. Aşağıdaki kayıtlar temsilidir.
          </div>

          <DataTable
            columns={
              type === "Ders Bilgileri"
                ? ["Ders Kodu", "Ders Adı", "Sınıf", "Süre"]
                : ["Öğrenci No", "Ders Kodu", "Durum"]
            }
            rows={
              type === "Ders Bilgileri"
                ? [
                    ["BM101", "Matematik I", 1, 60],
                    ["BM401", "Bulut Bilişim", 4, 60],
                    ["BM403", "Paralel Programlama", 4, ""],
                  ]
                : [
                    ["DEMO00001", "BM101", "Geçerli"],
                    ["DEMO00002", "BM201", "Geçerli"],
                    ["DEMO00003", "", "Ders kodu eksik"],
                    ["DEMO00004", "BM401", "Geçerli"],
                  ]
            }
          />

          <div className="flex justify-between">
            <button
              onClick={() => setStage(1)}
              className="border border-slate-200 bg-white rounded-lg px-5 py-3 text-sm"
            >
              Geri
            </button>

            <button
              onClick={() => setStage(3)}
              className="bg-[#1c4082] text-white rounded-lg px-5 py-3 text-sm"
            >
              Verileri Doğrula
            </button>
          </div>
        </div>
      )}

      {stage === 3 && (
        <div className="bg-white rounded-xl shadow-sm p-6 space-y-5">
          <h2 className="font-bold">Doğrulama Sonuçları</h2>

          <div className="bg-green-50 p-4 rounded-lg flex items-center gap-3 text-green-700">
            <CheckCircle2 size={22} />
            Geçerli örnek kayıtlar bulundu.
          </div>

          <div className="bg-amber-50 p-4 rounded-lg flex items-center gap-3 text-amber-800">
            <AlertTriangle size={22} />
            Bir örnek kayıtta zorunlu alan eksik.
          </div>

          <p className="text-sm text-slate-500">
            Gerçek uygulamada hatalı kayıtlar düzeltilmeden
            veri aktarımı tamamlanamaz.
          </p>

          <div className="flex justify-between">
            <button
              onClick={() => setStage(1)}
              className="border border-slate-200 rounded-lg px-4 py-3 text-sm"
            >
              Yeniden Dosya Seç
            </button>

            <button
              onClick={() => setStage(4)}
              className="bg-[#1c4082] text-white rounded-lg px-4 py-3 text-sm"
            >
              Örnek Düzeltmeyi Simüle Et
            </button>
          </div>
        </div>
      )}

      {stage === 4 && (
        <div className="bg-white rounded-xl shadow-sm p-12 text-center">
          <CheckCircle2
            size={56}
            className="text-green-600 mx-auto mb-4"
          />

          <h2 className="font-bold text-xl">
            Örnek Aktarım Tamamlandı
          </h2>

          <p className="text-sm text-slate-500 mt-3">
            Aktarım süreci başarıyla simüle edildi.
            Gerçek veritabanına kayıt yapılmadı.
          </p>

          <button
            onClick={() => {
              setStage(1);
              setFileName("");
            }}
            className="bg-[#1c4082] text-white px-5 py-3 rounded-lg mt-6 text-sm"
          >
            Yeni Dosya Aktar
          </button>
        </div>
      )}
    </div>
  );
}
