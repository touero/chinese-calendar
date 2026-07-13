export default {
  year: 2016,
  source: {
    title: "国务院办公厅关于2016年部分节假日安排的通知",
    documentNumber: "国办发明电〔2015〕18号",
    publishedAt: "2015-12-11",
    url: "https://www.nea.gov.cn/2015-12/11/c_134905936.htm",
  },
  holidays: [
    { name: "元旦", start: "2016-01-01", end: "2016-01-03" },
    { name: "春节", start: "2016-02-07", end: "2016-02-13" },
    { name: "清明节", start: "2016-04-02", end: "2016-04-04" },
    { name: "劳动节", start: "2016-04-30", end: "2016-05-02" },
    { name: "端午节", start: "2016-06-09", end: "2016-06-11" },
    { name: "中秋节", start: "2016-09-15", end: "2016-09-17" },
    { name: "国庆节", start: "2016-10-01", end: "2016-10-07" },
  ],
  adjustedWorkdays: [
    { date: "2016-02-06", relatedHoliday: "春节" },
    { date: "2016-02-14", relatedHoliday: "春节" },
    { date: "2016-06-12", relatedHoliday: "端午节" },
    { date: "2016-09-18", relatedHoliday: "中秋节" },
    { date: "2016-10-08", relatedHoliday: "国庆节" },
    { date: "2016-10-09", relatedHoliday: "国庆节" },
  ],
  guangxiSanyuesan: {
    name: "广西三月三",
    daysOff: [
      "2016-04-08",
      "2016-04-09",
      "2016-04-10",
      "2016-04-11",
    ],
    adjustedWorkdays: [],
  },
};
