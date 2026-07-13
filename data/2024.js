export default {
  year: 2024,
  source: {
    title: "国务院办公厅关于2024年部分节假日安排的通知",
    documentNumber: "国办发明电〔2023〕7号",
    publishedAt: "2023-10-25",
    url: "https://www.gov.cn/zhengce/content/202310/content_6911527.htm",
  },
  holidays: [
    { name: "元旦", start: "2024-01-01", end: "2024-01-01" },
    { name: "春节", start: "2024-02-10", end: "2024-02-17" },
    { name: "清明节", start: "2024-04-04", end: "2024-04-06" },
    { name: "劳动节", start: "2024-05-01", end: "2024-05-05" },
    { name: "端午节", start: "2024-06-10", end: "2024-06-10" },
    { name: "中秋节", start: "2024-09-15", end: "2024-09-17" },
    { name: "国庆节", start: "2024-10-01", end: "2024-10-07" },
  ],
  adjustedWorkdays: [
    { date: "2024-02-04", relatedHoliday: "春节" },
    { date: "2024-02-18", relatedHoliday: "春节" },
    { date: "2024-04-07", relatedHoliday: "清明节" },
    { date: "2024-04-28", relatedHoliday: "劳动节" },
    { date: "2024-05-11", relatedHoliday: "劳动节" },
    { date: "2024-09-14", relatedHoliday: "中秋节" },
    { date: "2024-09-29", relatedHoliday: "国庆节" },
    { date: "2024-10-12", relatedHoliday: "国庆节" },
  ],
  guangxiSanyuesan: {
    name: "广西三月三",
    daysOff: ["2024-04-11", "2024-04-12"],
    adjustedWorkdays: [],
  },
};
