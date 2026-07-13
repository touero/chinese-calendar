export default {
  year: 2014,
  source: {
    title: "国务院办公厅关于2014年部分节假日安排的通知",
    documentNumber: "国办发明电〔2013〕28号",
    publishedAt: "2013-12-11",
    url: "https://www.yueyang.gov.cn/gggs/szbm/content_230742.html",
  },
  holidays: [
    { name: "元旦", start: "2014-01-01", end: "2014-01-01" },
    { name: "春节", start: "2014-01-31", end: "2014-02-06" },
    { name: "清明节", start: "2014-04-05", end: "2014-04-07" },
    { name: "劳动节", start: "2014-05-01", end: "2014-05-03" },
    { name: "端午节", start: "2014-05-31", end: "2014-06-02" },
    { name: "中秋节", start: "2014-09-06", end: "2014-09-08" },
    { name: "国庆节", start: "2014-10-01", end: "2014-10-07" },
  ],
  adjustedWorkdays: [
    { date: "2014-01-26", relatedHoliday: "春节" },
    { date: "2014-02-08", relatedHoliday: "春节" },
    { date: "2014-05-04", relatedHoliday: "劳动节" },
    { date: "2014-09-28", relatedHoliday: "国庆节" },
    { date: "2014-10-11", relatedHoliday: "国庆节" },
  ],
  guangxiSanyuesan: {
    name: "广西三月三",
    daysOff: ["2014-04-02", "2014-04-03"],
    adjustedWorkdays: [],
  },
};
