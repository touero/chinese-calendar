export default {
  year: 2015,
  source: {
    title: "国务院办公厅关于2015年部分节假日安排的通知",
    documentNumber: "国办发明电〔2014〕28号",
    publishedAt: "2014-12-16",
    url: "https://www.nea.gov.cn/2015-01/08/c_133904166.htm",
  },
  holidays: [
    { name: "元旦", start: "2015-01-01", end: "2015-01-03" },
    { name: "春节", start: "2015-02-18", end: "2015-02-24" },
    { name: "清明节", start: "2015-04-04", end: "2015-04-06" },
    { name: "劳动节", start: "2015-05-01", end: "2015-05-03" },
    { name: "端午节", start: "2015-06-20", end: "2015-06-22" },
    {
      name: "抗战胜利纪念日",
      start: "2015-09-03",
      end: "2015-09-05",
      sourceUrl:
        "https://www.ndrc.gov.cn/xxgk/zcfb/qt/201505/t20150513_967883.html",
    },
    { name: "中秋节", start: "2015-09-26", end: "2015-09-27" },
    { name: "国庆节", start: "2015-10-01", end: "2015-10-07" },
  ],
  adjustedWorkdays: [
    { date: "2015-01-04", relatedHoliday: "元旦" },
    { date: "2015-02-15", relatedHoliday: "春节" },
    { date: "2015-02-28", relatedHoliday: "春节" },
    {
      date: "2015-09-06",
      relatedHoliday: "抗战胜利纪念日",
      sourceUrl:
        "https://www.ndrc.gov.cn/xxgk/zcfb/qt/201505/t20150513_967883.html",
    },
    { date: "2015-10-10", relatedHoliday: "国庆节" },
  ],
  guangxiSanyuesan: {
    name: "广西三月三",
    daysOff: ["2015-04-20", "2015-04-21"],
    adjustedWorkdays: [],
  },
};
