// Each picture is a separately dated archive item. The year below dates the event.
const nba = 'https://www.nba.com/';
const hall = 'https://www.hoophall.com/hall-of-famers/';
const alumni = nba + 'lakers/history/alumni/kobe-bryant';
const numbers = 'https://pr.nba.com/kobe-bryant-jersey-retirement-numbers/';
const moments = [
  {year:1996, photo:'dunk', source:nba+'news/week-history-kobe-bryant-makes-nba-debut-los-angeles-lakers-1996',
   zh:['从高中走进湖人','夏洛特黄蜂在第 13 顺位选中科比，随后把他交易到洛杉矶。11 月 3 日，18 岁的他身披 8 号球衣，第一次踏上 NBA 的赛场。'],
   en:['Straight out of high school','Charlotte picked Kobe 13th and traded him to Los Angeles. On November 3, he made his NBA debut in No. 8 at just 18 years old.']},
  {year:1997, photo:'utah', source:nba+'news/city-struggles-process-death-icon',
   zh:['犹他的四次失手','新秀赛季最后一场，科比在第四节末段和加时赛一共投出四个三不沾。爵士淘汰了湖人。十九年后，告别战的对手，还是犹他。'],
   en:['Four air balls in Utah','Four shots missed everything in the closing minutes and overtime. Utah sent the rookie home. Nineteen years later, the Jazz would be across from him on his final night.']},
  {year:2000, photo:'free', source:nba+'lakers/news/180823-lakers-history-kobes-overtime-heroics-2000-finals',
   zh:['加时赛，交给 8 号','总决赛第四场，奥尼尔在加时赛犯满离场，湖人只领先一分。脚踝有伤的科比在加时赛拿下 8 分。两场之后，他捧起第一座总冠军奖杯。'],
   en:['Overtime belongs to No. 8','Shaq fouled out in Game 4 with the Lakers up one. On a sprained ankle, Kobe scored eight in overtime against Indiana. Two games later he held his first NBA trophy.']},
  {year:2002, photo:'arena', source:alumni,
   zh:['三年，三座奖杯','从步行者、76 人到篮网，湖人连续三年站上总决赛的舞台。2002 年，科比和奥尼尔联手以 4 比 0 击败新泽西，完成三连冠。'],
   en:['Three in a row','Indiana, Philadelphia, New Jersey. A different Finals opponent each year, the same champions. Kobe and Shaq finished the three-peat by sweeping the Nets.']},
  {year:2006, photo:'free', source:nba+'lakers/news/kobe_history_060123.html',
   zh:['8 号的第 81 分','1 月 22 日，对阵多伦多猛龙。中场休息时，科比拿了 26 分。下半场，他又得了 55 分。湖人以 122 比 104 逆转取胜。那个夏天，他换上了 24 号。'],
   en:['Eighty-one in white','On January 22, Kobe had 26 at halftime against Toronto. He added 55 in the second half as the Lakers came back to win 122–104. The following season he wore No. 24.']},
  {year:2008, photo:'utah', source:hall+'kobe-bryant',
   zh:['从洛杉矶到北京','身穿湖人 24 号的科比捧起了常规赛 MVP 奖杯。到了夏天，他换上美国队的 10 号球衣，在北京第一次赢得奥运金牌。'],
   en:['From L.A. to Beijing','In No. 24, he won the regular-season MVP award. That summer, he pulled on No. 10 for the United States and won his first Olympic gold in Beijing.']},
  {year:2009, photo:'parade', source:nba+'lakers/history/back-to-back-champions',
   zh:['第一次总决赛 MVP','总决赛第五场，湖人在奥兰多结束了系列赛，以 4 比 1 战胜魔术。距离上次夺冠已经过去七年。科比带回第四座总冠军奖杯，也第一次当选总决赛 MVP。'],
   en:['A first Finals MVP','The Lakers closed out the Magic in Orlando, winning the series 4–1. Seven years after his last title, Kobe came home with a fourth championship and his first Finals MVP.']},
  {year:2010, photo:'battier', source:nba+'news/history-finals-moments-ron-artest-3-pointer-2010',
   zh:['抢七，15 个篮板','总决赛第七场，面对凯尔特人，科比 24 投只中 6 球。他一次次挤进篮下，抢了 15 个篮板。终场比分 83 比 79，湖人卫冕，科比拿到第五冠。'],
   en:['Fifteen rebounds in Game 7','Against Boston, Kobe made just six of 24 shots. He kept working his way into the paint and came down with 15 rebounds. The Lakers won 83–79. His fifth ring.']},
  {year:2012, photo:'jump', source:'https://www.fiba.basketball/en/news/olym-usa-hold-off-spain-win-second-gold-in-a-row',
   zh:['伦敦的第二枚金牌','四年后，又是美国与西班牙在奥运男篮决赛相遇。科比再次身穿 10 号，以 107 比 100 的胜利，为自己的第二次奥运之旅收尾。'],
   en:['Gold again in London','Four years after Beijing, the United States met Spain again in the Olympic final. Wearing No. 10, Kobe finished his second Olympic run with a 107–100 win.']},
  {year:2016, photo:'game', source:nba+'lakers/news/160413_runningdiary',
   zh:['最后一场，60 分','4 月 13 日，湖人主场迎战爵士。科比拿下 60 分，又送出一记长传，克拉克森扣篮得手。记分牌停在了 101 比 96。'],
   en:['Sixty on his way out','On April 13, Kobe scored 60 against the Jazz. Then he sent a pass downcourt for Jordan Clarkson to dunk. The scoreboard stopped at 101–96.']},
  {year:2017, photo:'arena', source:numbers,
   zh:['两件球衣，并肩升起','12 月 18 日，湖人在主场退役了科比的两件球衣。十年 8 号，十年 24 号。那晚，它们一起挂上了球馆穹顶。'],
   en:['Side by side','On December 18, the Lakers retired both of Kobe’s numbers. Ten seasons in No. 8 and ten in No. 24, together in the rafters.']}
];
