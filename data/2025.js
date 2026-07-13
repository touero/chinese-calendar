export default {
  year: 2025,
  source: {
    title: "国务院办公厅关于2025年部分节假日安排的通知",
    documentNumber: "国办发明电〔2024〕12号",
    publishedAt: "2024-11-12",
    url: "https://www.gov.cn/zhengce/zhengceku/202411/content_6986383.htm",
  },
  holidays: [
    { name: "元旦", start: "2025-01-01", end: "2025-01-01" },
    { name: "春节", start: "2025-01-28", end: "2025-02-04" },
    { name: "清明节", start: "2025-04-04", end: "2025-04-06" },
    { name: "劳动节", start: "2025-05-01", end: "2025-05-05" },
    { name: "端午节", start: "2025-05-31", end: "2025-06-02" },
    {
      name: "国庆节、中秋节",
      start: "2025-10-01",
      end: "2025-10-08",
    },
  ],
  adjustedWorkdays: [
    { date: "2025-01-26", relatedHoliday: "春节" },
    { date: "2025-02-08", relatedHoliday: "春节" },
    { date: "2025-04-27", relatedHoliday: "劳动节" },
    { date: "2025-09-28", relatedHoliday: "国庆节、中秋节" },
    { date: "2025-10-11", relatedHoliday: "国庆节、中秋节" },
  ],
  guangxiSanyuesan: {
    name: "广西三月三",
    daysOff: ["2025-03-31", "2025-04-01"],
    adjustedWorkdays: [],
  },
};
