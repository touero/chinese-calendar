export default {
  year: 2018,
  source: {
    title: "国务院办公厅关于2018年部分节假日安排的通知",
    documentNumber: "国办发明电〔2017〕12号",
    publishedAt: "2017-11-30",
    url: "https://app.www.gov.cn/govdata/gov/201711/30/415918/article.html",
  },
  holidays: [
    { name: "元旦", start: "2017-12-30", end: "2018-01-01" },
    { name: "春节", start: "2018-02-15", end: "2018-02-21" },
    { name: "清明节", start: "2018-04-05", end: "2018-04-07" },
    { name: "劳动节", start: "2018-04-29", end: "2018-05-01" },
    { name: "端午节", start: "2018-06-16", end: "2018-06-18" },
    { name: "中秋节", start: "2018-09-22", end: "2018-09-24" },
    { name: "国庆节", start: "2018-10-01", end: "2018-10-07" },
  ],
  adjustedWorkdays: [
    { date: "2018-02-11", relatedHoliday: "春节" },
    { date: "2018-02-24", relatedHoliday: "春节" },
    { date: "2018-04-08", relatedHoliday: "清明节" },
    { date: "2018-04-28", relatedHoliday: "劳动节" },
    { date: "2018-09-29", relatedHoliday: "国庆节" },
    { date: "2018-09-30", relatedHoliday: "国庆节" },
  ],
  guangxiSanyuesan: {
    name: "广西三月三",
    daysOff: ["2018-04-18", "2018-04-19", "2018-04-20"],
    adjustedWorkdays: ["2018-04-15"],
  },
};
