export default {
  year: 2017,
  source: {
    title: "国务院办公厅关于2017年部分节假日安排的通知",
    documentNumber: "国办发明电〔2016〕17号",
    publishedAt: "2016-12-02",
    url: "https://app.www.gov.cn/govdata/gov/201612/01/394246/article.html",
  },
  holidays: [
    { name: "元旦", start: "2016-12-31", end: "2017-01-02" },
    { name: "春节", start: "2017-01-27", end: "2017-02-02" },
    { name: "清明节", start: "2017-04-02", end: "2017-04-04" },
    { name: "劳动节", start: "2017-04-29", end: "2017-05-01" },
    { name: "端午节", start: "2017-05-28", end: "2017-05-30" },
    {
      name: "国庆节、中秋节",
      start: "2017-10-01",
      end: "2017-10-08",
    },
  ],
  adjustedWorkdays: [
    { date: "2017-01-22", relatedHoliday: "春节" },
    { date: "2017-02-04", relatedHoliday: "春节" },
    { date: "2017-04-01", relatedHoliday: "清明节" },
    { date: "2017-05-27", relatedHoliday: "端午节" },
    { date: "2017-09-30", relatedHoliday: "国庆节、中秋节" },
  ],
  guangxiSanyuesan: {
    name: "广西三月三",
    daysOff: ["2017-03-30", "2017-03-31", "2017-04-01"],
    adjustedWorkdays: ["2017-04-08"],
  },
};
