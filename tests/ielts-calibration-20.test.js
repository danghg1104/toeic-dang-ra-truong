const fs = require('fs');
const path = require('path');
const vm = require('vm');
const assert = require('assert');

const ROOT = path.resolve(__dirname, '..');

function loadEnv() {
  const sandbox = {
    console,
    Math,
    Set,
    Map,
    RegExp,
    Object,
    Array,
    String,
    Number,
    Error,
    nlp: require('compromise')
  };
  sandbox.window = sandbox;
  sandbox.self = sandbox;
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'js', 'local-writing-speaking-grader.js'), 'utf8'), sandbox);
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'js', 'ielts-writing-bank.js'), 'utf8'), sandbox);
  return {
    grader: sandbox.LocalWritingSpeakingGrader,
    bank: sandbox.IeltsWritingBank,
    nlp: sandbox.nlp
  };
}

const { grader, bank, nlp } = loadEnv();
const t1 = Object.fromEntries(bank.TASK1_PROMPTS.map(p => [p.id, p]));
const t2 = Object.fromEntries(bank.TASK2_PROMPTS.map(p => [p.id, p]));

const CALIBRATION_SET = [
  {
    id: 'cal_01_t2_band85',
    prompt: t2.ielts_t2_opinion_remote,
    expectedBand: 8.5,
    text: t2.ielts_t2_opinion_remote.sample + '\nNot only does this model preserve high output, but it also cultivates long-term resilience across global teams, thereby mitigating costly turnover.'
  },
  {
    id: 'cal_02_t2_band80',
    prompt: t2.ielts_t2_discuss_degree,
    expectedBand: 8.0,
    text: t2.ielts_t2_discuss_degree.sample
  },
  {
    id: 'cal_03_t1_band80',
    prompt: t1.ielts_t1_line_energy,
    expectedBand: 7.5,
    text: t1.ielts_t1_line_energy.sample
  },
  {
    id: 'cal_04_t1_band75',
    prompt: t1.ielts_t1_pie_budget,
    expectedBand: 7.5,
    text: t1.ielts_t1_pie_budget.sample
  },
  {
    id: 'cal_05_t2_band75',
    prompt: t2.ielts_t2_problem_traffic,
    expectedBand: 7.5,
    text: t2.ielts_t2_problem_traffic.sample
  },
  {
    id: 'cal_06_t2_band70',
    prompt: t2.ielts_t2_adv_ai_health,
    expectedBand: 7.5,
    text: t2.ielts_t2_adv_ai_health.sample
  },
  {
    id: 'cal_07_t1_band70',
    prompt: t1.ielts_t1_bar_commute,
    expectedBand: 7.5,
    text: t1.ielts_t1_bar_commute.sample
  },
  {
    id: 'cal_08_t1_band70',
    prompt: t1.ielts_t1_table_students,
    expectedBand: 7.5,
    text: t1.ielts_t1_table_students.sample
  },
  {
    id: 'cal_09_t2_band65',
    prompt: t2.ielts_t2_twopart_cashless,
    expectedBand: 6.5,
    text: [
      'Today many shops use phones and cards instead of paper money. In this essay, I will explain why this happens and who may have difficulty with it.',
      '',
      'People prefer digital payments because they are quick and easy to carry. Shoppers do not need coins in their pockets, and stores count money faster after closing. Because internet access is wider, online banking has grown across many cities.',
      '',
      'However, older citizens and rural families often struggle when cash stops working. If a phone battery dies or a network fails, buying basic food becomes stressful. Many people still depend on traditional banking support.',
      '',
      'In conclusion, convenience drives digital payments forward, yet keeping cash available protects vulnerable citizens from sudden risks.'
    ].join('\n')
  },
  {
    id: 'cal_10_t2_band65',
    prompt: t2.ielts_t2_opinion_transit,
    expectedBand: 6.5,
    text: [
      'Nowadays, heavy traffic affects many big cities. In my opinion, governments should spend more public money on railways and buses instead of widening highways for private cars.',
      '',
      'First, building wider highways does not solve traffic jams for a long time. When roads look empty, more drivers decide to buy private cars, which brings congestion back quickly. Moreover, cars consume large amounts of fuel and pollute city air.',
      '',
      'Second, modern railways move thousands of commuters safely on the same track. Public buses also give students and workers affordable transport every day. Although building rail systems costs substantial funding initially, the sustainable environmental benefits last for decades.',
      '',
      'In conclusion, public investment in railways and urban buses is far smarter than expanding highways for private vehicles.'
    ].join('\n')
  },
  {
    id: 'cal_11_t1_band60',
    prompt: t1.ielts_t1_line_ecommerce,
    expectedBand: 6.0,
    text: [
      'The graph compares retail sales in online stores and physical stores from 2018 to 2024.',
      '',
      'Overall, online sales went up fast while store sales went down slightly during the period.',
      '',
      'In 2018, physical stores made 410 billion while online platforms made 140 billion. Then in 2020, stores dropped to 340 billion and online grew to 275 billion.',
      '',
      'Later in 2022, stores stood at 365 billion and online stood at 360 billion. By 2024, online reached 445 billion and physical stores fell to 350 billion.'
    ].join('\n')
  },
  {
    id: 'cal_12_t2_band60',
    prompt: t2.ielts_t2_discuss_social_media,
    expectedBand: 6.0,
    text: [
      'Short videos on social media change young students every day. While platforms help learning, I think digital habits also weaken reading focus.',
      '',
      'First, educational channels make lessons clear. Second, students watch science videos for free. Moreover, learners improve English listening quickly. Furthermore, rural educators share materials online.',
      '',
      'Finally, short clips damage attention spans. First, teenagers scroll endlessly at night. Second, books feel too slow for young readers. Moreover, notifications interrupt study habits.',
      '',
      'In conclusion, social media offers learning benefits, but students need clear limits.'
    ].join('\n')
  },
  {
    id: 'cal_13_t1_band55',
    prompt: t1.ielts_t1_bar_library,
    expectedBand: 5.5,
    text: [
      'The bar chart gives details about library use across three age groups in 2024.',
      '',
      'In the young group aged 18 to 29, 76% used digital platforms and 24% read printed books. People aged 30 to 49 had 58% digital usage and 42% printed book usage.',
      '',
      'Meanwhile, older readers aged 50 and above chose printed books at 71%, while only 29% selected digital resources at the library.'
    ].join('\n')
  },
  {
    id: 'cal_14_t2_band55',
    prompt: t2.ielts_t2_problem_plastic,
    expectedBand: 5.5,
    text: [
      'Nowadays many supermarkets use a lot of plastic bags and things. This is a very big problem for kids and families.',
      '',
      'Companies like plastic because it is very good for packing food cheap. People don\'t bring cloth bags when shopping, so waste grows fast every day.',
      '',
      'Supermarkets can\'t stop plastic alone, so consumers should reuse bags and stop buying stuff with heavy wrappers.'
    ].join('\n')
  },
  {
    id: 'cal_15_t2_band55',
    prompt: t2.ielts_t2_opinion_remote,
    expectedBand: 5.5,
    text: [
      'Remote work is becoming normal for many office workers around the world today. Workers stay at home and use laptops for meetings every morning.',
      'Working at home saves travel time and money for staff. They can eat lunch at home and avoid crowded buses. Employers also save office electricity and rent costs. However, some young workers feel lonely without colleagues nearby. Managers must call them often to keep good teamwork.'
    ].join('\n')
  },
  {
    id: 'cal_16_t1_band50',
    prompt: t1.ielts_t1_line_energy,
    expectedBand: 5.0,
    text: [
      'The chart is about energy from 2010 to 2025.',
      '',
      'Wind power increased of 89% and reached 97% in 2025. Solar stood at 77% for most years and hydro fell of 64%.'
    ].join('\n')
  },
  {
    id: 'cal_17_t2_band50',
    prompt: t2.ielts_t2_opinion_transit,
    expectedBand: 5.0,
    text: [
      'Buses help workers every day. Cars make heavy traffic on streets. Roads look very crowded every morning. Drivers wait long hours in cars. People want fast trains in cities. Governments can build clean buses. Trains carry many commuters easily. Public money can pay for buses.'
    ].join('\n')
  },
  {
    id: 'cal_18_t2_band50',
    prompt: t2.ielts_t2_discuss_degree,
    expectedBand: 5.0,
    text: [
      'Many people talk about university and practical training after high school. Both choices help young people find jobs.',
      '',
      'University teach deep theory for doctors and engineers, it helps graduates earn good salaries later. Student read books, he go to library every day and take long exams for four years. Vocational school is also helpful for workers, practical skills give fast jobs in factories and repair shops across towns.',
      '',
      'Training help young adults build a career quickly.'
    ].join('\n')
  },
  {
    id: 'cal_19_t2_band45_offtopic',
    prompt: t2.ielts_t2_discuss_degree,
    expectedBand: 4.5,
    text: [
      'Cooking traditional noodle soup at home is an enjoyable weekend activity for many households across Vietnam. When fresh herbs and aromatic spices are simmered slowly, the broth develops a rich flavor that families appreciate.',
      '',
      'Although restaurant dining offers convenience, preparing homemade dishes allows parents and children to spend peaceful afternoons together in the kitchen. Moreover, selecting fresh vegetables from local morning markets guarantees better nutrition and lower grocery bills.',
      '',
      'In conclusion, home cooking strengthens family bonds while preserving culinary traditions for future generations.'
    ].join('\n')
  },
  {
    id: 'cal_20_t1_band45_bad',
    prompt: t1.ielts_t1_table_students,
    expectedBand: 4.5,
    text: 'This table show students. Many childrens from country go study. They dont have informations about 999 thousand students and 888 students.'
  },
  {
    id: 'cal_21_t1_word_nums_75',
    prompt: t1.ielts_t1_line_energy,
    expectedBand: 7.5,
    text: [
      'The line chart compares the percentage of renewable electricity generated by wind, solar, and hydro power from 2010 to 2025.',
      '',
      'Overall, wind and solar power expanded substantially throughout the period, whereas hydro generation declined gradually.',
      '',
      'At the start of the period, hydro accounted for twenty-eight percent, while wind stood at twelve percent and solar made up just four percent. By 2015, wind climbed to twenty percent and solar reached eleven percent, compared with twenty-six percent for hydro.',
      '',
      'By 2025, wind energy surged to forty-two percent and solar followed closely at thirty-eight percent, leaving hydro power at only twenty-two percent.'
    ].join('\n')
  },
  {
    id: 'cal_22_t2_miss_part_55',
    prompt: t2.ielts_t2_twopart_cashless,
    expectedBand: 5.5,
    text: [
      'Digital payments are replacing paper currency around the world today. This essay will explore why people prefer cashless cards and smartphones.',
      '',
      'First, digital wallets provide great convenience for everyday shopping. Shoppers scan codes quickly without counting coins at checkout desks. Additionally, banks record transactions automatically, which reduces accounting errors.',
      '',
      'Second, mobile banking lowers cash handling costs for supermarkets and small cafes. Employees save time at the end of every shift because registers settle instantly.',
      '',
      'In conclusion, convenience and business efficiency explain why digital finance keeps growing quickly across cities.'
    ].join('\n')
  },
  {
    id: 'cal_23_t2_miss_sol_60',
    prompt: t2.ielts_t2_problem_traffic,
    expectedBand: 6.0,
    text: [
      'Traffic congestion and air pollution have worsened in major metropolitan areas in recent decades. This essay examines the fundamental causes of urban gridlock.',
      '',
      'A primary cause is inadequate public infrastructure combined with rising household incomes. Because bus schedules remain unreliable and metro networks lack suburban connections, commuters depend heavily on private vehicles and motorcycles.',
      '',
      'Furthermore, centralized business zones force millions of employees onto the same highways at identical morning hours, which triggers severe exhaust emissions and chronic delays.',
      '',
      'In summary, car dependency and urban centralization clearly explain why city traffic continues to deteriorate.'
    ].join('\n')
  },
  {
    id: 'cal_24_t2_no_peel_55',
    prompt: t2.ielts_t2_opinion_remote,
    expectedBand: 5.5,
    text: [
      'Many firms let staff work at home permanently today. In my opinion, permanent remote work benefits workers and employers.',
      '',
      'Working at home offers comfort for office employees everywhere. Workers wake up later and wear casual clothes every morning. Families feel happier in quiet homes all week. Staff also enjoy flexible schedules every day.',
      '',
      'Companies also enjoy clear operational benefits from remote teams. Offices pay smaller utility bills each month. Managers hire staff across different towns effortlessly. Teams save office supplies across whole departments.',
      '',
      'In conclusion, remote work clearly supports both modern companies and office staff.'
    ].join('\n')
  },
  {
    id: 'cal_25_t2_vietlish_50',
    prompt: t2.ielts_t2_discuss_degree,
    expectedBand: 5.0,
    text: [
      'Nowadays many kids think university is very important. However, despite of high cost, practical skill help students find job fast.',
      '',
      'Universities give student much knowledges and informations. However, students depend of teachers too much and don\'t have practical experiences. Vocational schools teach real things and students get better quickly.',
      '',
      'In conclusion, vocational training are useful for young people.'
    ].join('\n')
  },
  {
    id: 'cal_26_t2_good_peel_80',
    prompt: t2.ielts_t2_opinion_transit,
    expectedBand: 7.5,
    text: t2.ielts_t2_opinion_transit.sample + '\nFurthermore, integrated transit networks lower long-term urban healthcare costs because cleaner air reduces respiratory illness across densely populated districts.'
  },
  {
    id: 'cal_27_t1_bar_frac_75',
    prompt: t1.ielts_t1_bar_library,
    expectedBand: 7.5,
    text: [
      'The bar chart compares the percentage of three age groups using digital e-resources and printed books at public libraries in 2024.',
      '',
      'Overall, younger adults heavily favored digital services, whereas older citizens preferred printed books.',
      '',
      'Specifically, seventy-six percent of readers aged 18 to 29 used digital resources, while nearly a quarter borrowed printed books. Among adults aged 30 to 49, digital adoption reached fifty-eight percent compared with forty-two percent for physical books.',
      '',
      'By contrast, roughly three quarters of seniors aged 50 and over selected printed books at seventy-one percent, while twenty-nine percent accessed digital platforms.'
    ].join('\n')
  },
  {
    id: 'cal_28_t2_one_side_disc_55',
    prompt: t2.ielts_t2_discuss_social_media,
    expectedBand: 5.5,
    text: [
      'Short social media clips are spreading among teenagers everywhere today. I believe these rapid videos seriously damage reading focus.',
      '',
      'First, endless fifteen-second clips harm sustained attention spans because the brain expects instant stimulation. Students struggle to concentrate on long textbooks during evening homework.',
      '',
      'Moreover, frequent phone notifications distract teenagers away from quiet reading habits, weakening academic stamina over entire school semesters.',
      '',
      'In conclusion, social media clips harm youth focus and should be strictly limited at home.'
    ].join('\n')
  },
  {
    id: 'cal_29_t2_adv_ai_75',
    prompt: t2.ielts_t2_adv_ai_health,
    expectedBand: 7.5,
    text: t2.ielts_t2_adv_ai_health.sample
  },
  {
    id: 'cal_30_t1_table_prep_60',
    prompt: t1.ielts_t1_table_students,
    expectedBand: 6.0,
    text: [
      'The table illustrates international university students across four countries in 2015, 2020, and 2024.',
      '',
      'Overall, student numbers rose in all four countries, and Canada became the largest destination by 2024.',
      '',
      'In 2015, Australia hosted 280 thousand students while Canada hosted 240 thousand students. Canada increased of 390 thousand in 2020 and reached 520 thousand in 2024. Meanwhile, Germany grew to 360 thousand and Japan reached 260 thousand.'
    ].join('\n')
  }
];

let maxDelta = 0;
const report = [];
const failures = [];

for (const item of CALIBRATION_SET) {
  const res = grader.gradeWriting(item.text, item.prompt, { nlp });
  const predicted = res.ielts.overallBand;
  const delta = Number((predicted - item.expectedBand).toFixed(2));
  maxDelta = Math.max(maxDelta, Math.abs(delta));
  const row = {
    id: item.id,
    expected: item.expectedBand,
    predicted,
    delta,
    criteria: res.ielts.criteria
  };
  report.push(row);
  if (Math.abs(delta) > 0.5) {
    failures.push(row);
  }
}

console.log(`=== IELTS CALIBRATION ${CALIBRATION_SET.length} REPORT ===`);
report.forEach(r => {
  const mark = Math.abs(r.delta) <= 0.5 ? 'OK' : 'DRIFT';
  console.log(`${mark.padEnd(5)} ${r.id.padEnd(28)} exp=${r.expected.toFixed(1)} pred=${r.predicted.toFixed(1)} delta=${(r.delta >= 0 ? '+' : '') + r.delta.toFixed(1)} | TA=${r.criteria.taskResponse} CC=${r.criteria.coherenceCohesion} LR=${r.criteria.lexicalResource} GRA=${r.criteria.grammaticalRange}`);
});
console.log(`Max abs delta: ${maxDelta.toFixed(1)} | Drifts (>0.5): ${failures.length}/${CALIBRATION_SET.length}`);

assert.strictEqual(failures.length, 0, `Calibration drift > 0.5 on ${failures.length} essays: ${failures.map(f => `${f.id}(exp=${f.expected},pred=${f.predicted})`).join(', ')}`);
console.log(`[ielts-calibration-${CALIBRATION_SET.length}] ALL ${CALIBRATION_SET.length} ESSAYS WITHIN +/-0.5 BAND`);
