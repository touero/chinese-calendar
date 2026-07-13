export default {
  year: 2026,
  source: {
    title: "国务院办公厅关于2026年部分节假日安排的通知",
    documentNumber: "国办发明电〔2025〕7号",
    publishedAt: "2025-11-04",
    url: "https://www.gov.cn/zhengce/zhengceku/202511/content_7047091.htm",
  },
  holidays: [
    { name: "元旦", start: "2026-01-01", end: "2026-01-03" },
    { name: "春节", start: "2026-02-15", end: "2026-02-23" },
    { name: "清明节", start: "2026-04-04", end: "2026-04-06" },
    { name: "劳动节", start: "2026-05-01", end: "2026-05-05" },
    { name: "端午节", start: "2026-06-19", end: "2026-06-21" },
    { name: "中秋节", start: "2026-09-25", end: "2026-09-27" },
    { name: "国庆节", start: "2026-10-01", end: "2026-10-07" },
  ],
  adjustedWorkdays: [
    { date: "2026-01-04", relatedHoliday: "元旦" },
    { date: "2026-02-14", relatedHoliday: "春节" },
    { date: "2026-02-28", relatedHoliday: "春节" },
    { date: "2026-05-09", relatedHoliday: "劳动节" },
    { date: "2026-09-20", relatedHoliday: "国庆节" },
    { date: "2026-10-10", relatedHoliday: "国庆节" },
  ],
  guangxiSanyuesan: {
    name: "广西三月三",
    daysOff: [
      "2026-04-17",
      "2026-04-18",
      "2026-04-19",
      "2026-04-20",
    ],
    adjustedWorkdays: [],
  },
};
