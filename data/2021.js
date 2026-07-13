export default {
  year: 2021,
  source: {
    title: "国务院办公厅关于2021年部分节假日安排的通知",
    documentNumber: "国办发明电〔2020〕27号",
    publishedAt: "2020-11-25",
    url: "https://app.www.gov.cn/govdata/gov/202011/26/465359/article.html",
  },
  holidays: [
    { name: "元旦", start: "2021-01-01", end: "2021-01-03" },
    { name: "春节", start: "2021-02-11", end: "2021-02-17" },
    { name: "清明节", start: "2021-04-03", end: "2021-04-05" },
    { name: "劳动节", start: "2021-05-01", end: "2021-05-05" },
    { name: "端午节", start: "2021-06-12", end: "2021-06-14" },
    { name: "中秋节", start: "2021-09-19", end: "2021-09-21" },
    { name: "国庆节", start: "2021-10-01", end: "2021-10-07" },
  ],
  adjustedWorkdays: [
    { date: "2021-02-07", relatedHoliday: "春节" },
    { date: "2021-02-20", relatedHoliday: "春节" },
    { date: "2021-04-25", relatedHoliday: "劳动节" },
    { date: "2021-05-08", relatedHoliday: "劳动节" },
    { date: "2021-09-18", relatedHoliday: "中秋节" },
    { date: "2021-09-26", relatedHoliday: "国庆节" },
    { date: "2021-10-09", relatedHoliday: "国庆节" },
  ],
  guangxiSanyuesan: {
    name: "广西三月三",
    daysOff: ["2021-04-14", "2021-04-15", "2021-04-16"],
    adjustedWorkdays: ["2021-04-18"],
  },
};
