
export const courses = [
  ["BM101", "Matematik I", 1, "Zorunlu", 60, 105, "Normal"],
  ["BM103", "Fizik I", 1, "Zorunlu", 60, 98, "Normal"],
  ["BM105", "Bilgisayar Mühendisliğine Giriş", 1, "Zorunlu", 45, 110, "BİLMER"],
  ["BM201", "Veri Yapıları", 2, "Zorunlu", 60, 102, "Normal"],
  ["BM203", "Mantık Devreleri", 2, "Zorunlu", 60, 95, "BİLMER"],
  ["BM205", "Nesneye Yönelik Programlama", 2, "Zorunlu", 60, 92, "Normal"],
  ["BM301", "Programlama Dili III", 3, "Zorunlu", 60, 100, "Normal"],
  ["BM303", "Makine Öğrenmesi", 3, "Seçmeli", 60, 42, "Normal"],
  ["BM305", "Veri Madenciliği", 3, "Seçmeli", 60, 38, "Normal"],
  ["BM401", "Bulut Bilişim", 4, "Seçmeli", 60, 76, "Normal"],
  ["BM403", "Paralel Programlama", 4, "Seçmeli", 60, 48, "Laboratuvar"],
  ["BM405", "Veri Bilimi", 4, "Zorunlu", 60, 112, "Normal"],
  ["BM407", "Girişimcilik Uygulamaları", 4, "Zorunlu", 45, 125, "Normal"],
];

export const students = Array.from(
  { length: 40 },
  (_, index) => [
    `DEMO${String(index + 1).padStart(5, "0")}`,
    `Örnek Öğrenci ${index + 1}`,
    (index % 4) + 1,
    "Aktif",
    6 + (index % 4),
  ]
);

export const enrollments = Array.from(
  { length: 80 },
  (_, index) => {
    const studentIndex = index % students.length;
    const courseIndex = index % courses.length;

    const student = students[studentIndex];
    const course = courses[courseIndex];

    const studentGrade = Number(student[2]);
    const courseGrade = Number(course[2]);

    const type =
      studentGrade === courseGrade
        ? "Normal"
        : studentGrade > courseGrade
          ? "Alttan"
          : "Üstten";

    return [
      student[0],
      student[1],
      course[0],
      course[1],
      studentGrade,
      courseGrade,
      type,
    ];
  }
);
