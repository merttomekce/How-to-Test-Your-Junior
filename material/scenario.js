// Each choice names its next scene. Evidence is optional and uses { title, text } entries.
// Team-written TMMi feedback can include its goal, practice and page in the feedback field.
const scenario = {
  start: "opening",
  scenes: {
    opening: {
      title: "Karar akışını deneyin",
      prompt: "Bu önizlemede, iki seçeneğin akışı nasıl değiştirdiğini görebilirsiniz.",
      choices: [
        {
          label: "Ara sahneyi aç",
          feedback: "Bu seçim, tamamlamadan önce ek bir sahne açar.",
          next: "detail",
        },
        {
          label: "Tamamlamaya geç",
          feedback: "Bu seçim doğrudan bitişe götürür.",
          next: "finish",
        },
      ],
    },
    detail: {
      title: "Ara sahne",
      prompt: "İlk seçiminiz bu sahneyi açtı. Buradan bitişe ilerleyebilirsiniz.",
      choices: [
        {
          label: "Akışı tamamla",
          feedback: "Ara sahneyi tamamladınız. Sonraki ekran akışın bitişi.",
          next: "finish",
        },
      ],
    },
    finish: {
      title: "Akış tamamlandı",
      prompt: "Diğer yolu görmek için baştan başlayabilirsiniz.",
      choices: [],
    },
  },
};
