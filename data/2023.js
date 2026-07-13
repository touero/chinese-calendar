export default {
  year: 2023,
  source: {
    title: "国务院办公厅关于2023年部分节假日安排的通知",
    documentNumber: "国办发明电〔2022〕16号",
    publishedAt: "2022-12-08",
    url: "https://app.www.gov.cn/govdata/gov/202212/08/495070/article.html",
  },
  holidays: [
    { name: "元旦", start: "2022-12-31", end: "2023-01-02" },
    { name: "春节", start: "2023-01-21", end: "2023-01-27" },
    { name: "清明节", start: "2023-04-05", end: "2023-04-05" },
    { name: "劳动节", start: "2023-04-29", end: "2023-05-03" },
    { name: "端午节", start: "2023-06-22", end: "2023-06-24" },
    {
      name: "中秋节、国庆节",
      start: "2023-09-29",
      end: "2023-10-06",
    },
  ],
  adjustedWorkdays: [
    { date: "2023-01-28", relatedHoliday: "春节" },
    { date: "2023-01-29", relatedHoliday: "春节" },
    { date: "2023-04-23", relatedHoliday: "劳动节" },
    { date: "2023-05-06", relatedHoliday: "劳动节" },
    { date: "2023-06-25", relatedHoliday: "端午节" },
    { date: "2023-10-07", relatedHoliday: "中秋节、国庆节" },
    { date: "2023-10-08", relatedHoliday: "中秋节、国庆节" },
  ],
  guangxiSanyuesan: {
    name: "广西三月三",
    daysOff: ["2023-04-21", "2023-04-22", "2023-04-23"],
    adjustedWorkdays: [],
  },
};
