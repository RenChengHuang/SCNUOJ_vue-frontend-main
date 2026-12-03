export interface PracticeProblem {
  id: number; title: string; topic: string; statement: string
  input: string; output: string; sampleIn: string; sampleOut: string
}

export const problems: PracticeProblem[] = [
  { id: 7101, title: '训练营积分', topic: '基础运算', statement: '训练营共有两轮练习，计算选手两轮得分之和。', input: '两个整数 a 和 b（0 ≤ a, b ≤ 1000）。', output: '输出一个整数，表示总分。', sampleIn: '12 18', sampleOut: '30' },
  { id: 7102, title: '最大公约数', topic: '数论', statement: '求两个正整数共同拥有的最大正因数。', input: '两个正整数 a 和 b，均不超过 10⁹。', output: '输出 a 与 b 的最大公约数。', sampleIn: '18 24', sampleOut: '6' },
  { id: 7103, title: '逆序报数', topic: '序列处理', statement: '将一组报名编号按读取顺序反向输出。', input: '一行不超过 1000 个整数，以空格分隔。', output: '将编号逆序输出，以单个空格分隔。', sampleIn: '3 7 11', sampleOut: '11 7 3' },
  { id: 7104, title: '回文校验', topic: '字符串', statement: '判断一个单词从左向右和从右向左读取是否完全相同。', input: '一个长度为 1 至 1000 的小写英文字母串。', output: '若为回文输出 YES，否则输出 NO。', sampleIn: 'level', sampleOut: 'YES' },
  { id: 7105, title: '成绩中位数', topic: '排序与统计', statement: '将奇数个成绩排序，找出位于正中的成绩。', input: '一行奇数个整数，各项以空格分隔。', output: '输出排序后的中位数。', sampleIn: '9 2 5 3 7', sampleOut: '5' },
  { id: 7106, title: '号码去重', topic: '排序与统计', statement: '报名清单可能重复，统计不同编号的数量。', input: '一行整数编号，以空格分隔。', output: '输出不同编号的个数。', sampleIn: '12 12 9 3 9', sampleOut: '3' },
  { id: 7107, title: '累计里程', topic: '序列处理', statement: '根据每天骑行的距离，计算从第一天到每一天的累计里程。', input: '一行非负整数，至少含一天的记录。', output: '按日期顺序输出累计里程，空格分隔。', sampleIn: '3 5 2', sampleOut: '3 8 10' },
  { id: 7108, title: '偶数签到', topic: '排序与统计', statement: '统计签到表中偶数编号出现的次数。重复签到分别计数。', input: '一行整数，编号以空格分隔。', output: '输出偶数出现的次数。', sampleIn: '1 8 4 7 6', sampleOut: '3' },
  { id: 7109, title: '方格边界', topic: '基础运算', statement: '给出矩形场地的长和宽，计算绕场一周的距离。', input: '一行两个正整数，分别为长和宽。', output: '输出矩形周长。', sampleIn: '7 4', sampleOut: '22' },
  { id: 7110, title: '温差记录', topic: '排序与统计', statement: '从一天的测温记录中计算最高温和最低温的差值。', input: '一行整数温度，至少含一个记录，允许负数。', output: '输出最高温减去最低温的结果。', sampleIn: '-4 1 8 3', sampleOut: '12' }
]
export const topics = [...new Set(problems.map(problem => problem.topic))]
