// Each choice names its next scene. Evidence is optional and uses { title, text } entries.
// Team-written TMMi feedback can include its goal, practice and page in the feedback field.
const scenario = {
  units: [
    { code: "K1", title: "Politika ve kurumsallaştırma" },
    { code: "K2", title: "Planlama ve izleme", start: "k2-01" },
    { code: "K3", title: "Tasarım, yürütme ve ortam" },
    { code: "K4", title: "Organizasyon ve test süreci altyapısı" },
    { code: "K5", title: "Gözden geçirme ve işlevsel olmayan test" },
    { code: "K6", title: "Değerlendirme ve iyileştirme" },
  ],
  scenes: {
    "k2-01": {
      title: "K2-01 · Test Planning",
      prompt: "Karar düğümü taslağı. Vaka ve görev içeriği eklendiğinde öğrenen burada kanıtı inceleyip bir karar verecek.",
      evidence: [],
      choices: [
        {
          label: "Ara sahneyi aç",
          feedback: "Bu seçim, tamamlamadan önce ek bir sahne açar.",
          next: "k2-detail",
        },
        {
          label: "Tamamlamaya geç",
          feedback: "Bu seçim doğrudan bitişe götürür.",
          next: "k2-finish",
        },
      ],
    },
    "k2-detail": {
      title: "Ara sahne",
      prompt: "İlk seçiminiz bu sahneyi açtı. Buradan bitişe ilerleyebilirsiniz.",
      choices: [
        {
          label: "Akışı tamamla",
          feedback: "Ara sahneyi tamamladınız. Sonraki ekran akışın bitişi.",
          next: "k2-finish",
        },
      ],
    },
    "k2-finish": {
      title: "Akış tamamlandı",
      prompt: "Diğer yolu görmek için baştan başlayabilirsiniz.",
      choices: [],
    },
  },
};
