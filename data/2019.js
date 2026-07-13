export default {
  year: 2019,
  source: {
    title: "国务院办公厅关于2019年部分节假日安排的通知",
    documentNumber: "国办发明电〔2018〕15号",
    publishedAt: "2018-12-06",
    url: "https://app.www.gov.cn/govdata/gov/201812/06/432792/article.html",
  },
  holidays: [
    { name: "元旦", start: "2018-12-30", end: "2019-01-01" },
    { name: "春节", start: "2019-02-04", end: "2019-02-10" },
    { name: "清明节", start: "2019-04-05", end: "2019-04-07" },
    {
      name: "劳动节",
      start: "2019-05-01",
      end: "2019-05-04",
      sourceUrl:
        "https://app.www.gov.cn/govdata/gov/201903/22/436883/article.html",
    },
    { name: "端午节", start: "2019-06-07", end: "2019-06-09" },
    { name: "中秋节", start: "2019-09-13", end: "2019-09-15" },
    { name: "国庆节", start: "2019-10-01", end: "2019-10-07" },
  ],
  adjustedWorkdays: [
    { date: "2018-12-29", relatedHoliday: "元旦" },
    { date: "2019-02-02", relatedHoliday: "春节" },
    { date: "2019-02-03", relatedHoliday: "春节" },
    {
      date: "2019-04-28",
      relatedHoliday: "劳动节",
      sourceUrl:
        "https://app.www.gov.cn/govdata/gov/201903/22/436883/article.html",
    },
    {
      date: "2019-05-05",
      relatedHoliday: "劳动节",
      sourceUrl:
        "https://app.www.gov.cn/govdata/gov/201903/22/436883/article.html",
    },
    { date: "2019-09-29", relatedHoliday: "国庆节" },
    { date: "2019-10-12", relatedHoliday: "国庆节" },
  ],
  guangxiSanyuesan: {
    name: "广西三月三",
    daysOff: ["2019-04-04", "2019-04-08"],
    adjustedWorkdays: [],
  },
};
