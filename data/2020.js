export default {
  year: 2020,
  source: {
    title: "国务院办公厅关于2020年部分节假日安排的通知",
    documentNumber: "国办发明电〔2019〕16号",
    publishedAt: "2019-11-21",
    url: "https://big5.www.gov.cn/gate/big5/www.gov.cn/zhengce/content/2019-11/21/content_5454164.htm",
  },
  holidays: [
    { name: "元旦", start: "2020-01-01", end: "2020-01-01" },
    {
      name: "春节",
      start: "2020-01-24",
      end: "2020-02-02",
      sourceUrl:
        "https://app.www.gov.cn/govdata/gov/202001/27/453442/article.html",
    },
    { name: "清明节", start: "2020-04-04", end: "2020-04-06" },
    { name: "劳动节", start: "2020-05-01", end: "2020-05-05" },
    { name: "端午节", start: "2020-06-25", end: "2020-06-27" },
    {
      name: "国庆节、中秋节",
      start: "2020-10-01",
      end: "2020-10-08",
    },
  ],
  adjustedWorkdays: [
    { date: "2020-01-19", relatedHoliday: "春节" },
    { date: "2020-04-26", relatedHoliday: "劳动节" },
    { date: "2020-05-09", relatedHoliday: "劳动节" },
    { date: "2020-06-28", relatedHoliday: "端午节" },
    { date: "2020-09-27", relatedHoliday: "国庆节、中秋节" },
    { date: "2020-10-10", relatedHoliday: "国庆节、中秋节" },
  ],
  guangxiSanyuesan: {
    name: "广西三月三",
    daysOff: [],
    adjustedWorkdays: [],
  },
};
