export const LEVELS = [
  { max: 20, label: 'Very weak', color: '#DC2626' },
  { max: 40, label: 'Weak', color: '#EA580C' },
  { max: 60, label: 'Medium', color: '#CA8A04' },
  { max: 80, label: 'Strong', color: '#65A30D' },
  { max: 100, label: 'Very strong', color: '#16A34A' },
];

const COMMON = [
  'password', '123456', '123456789', '12345678', '12345', 'qwerty', 'abc123', 'letmein', 'welcome', 'admin',
  'iloveyou', 'monkey', 'dragon', '111111', 'passw0rd', 'hello123', 'football', 'login', 'princess', 'sunshine', 'master',
  '123123', '654321', '000000', 'password1', 'qwerty123', '1234567', '1234567890', 'qwertyuiop', 'asdfghjkl', 'zxcvbnm',
  '1q2w3e4r', 'qazwsx', 'trustno1', 'starwars', 'whatever', 'shadow', 'superman', 'michael', 'jordan', 'charlie', 'freedom',
  'computer', 'internet', 'baseball', 'soccer', 'hockey', 'batman', 'access', 'flower', 'lovely', 'angel', '123qwe', 'qwe123',
  'welcome1', 'admin123', 'root', 'guest', 'test', 'testing', 'changeme', 'default', 'secret', 'secret123', 'password123',
  'pass1234', 'pass123', 'abc12345', 'abcd1234', 'abcdef', 'qwerty1', 'qwerty12', '123321', '112233', '121212', '123654',
  '987654321', '999999', '888888', '777777', '666666', '555555', '444444', '333333', '222222', '11111111', '00000000',
  '123123123', '1qaz2wsx', 'q1w2e3r4', 'asdf1234', 'zxcvbn', 'zaq12wsx', 'P@ssw0rd', 'Password1', 'Password123', 'Admin123',
  'India123', 'india123', 'love123', 'loveyou', 'hello', 'hello1', 'hello1234', 'welcome123', 'monkey123', 'dragon123',
  'sunshine1', 'princess1', 'football1', 'master123', 'shadow123', 'batman123', 'michael123', 'freedom1', 'whatever123',
  'killer', 'ninja', 'mustang', 'harley', 'summer', 'winter', 'spring', 'autumn', 'monday', 'friday', 'sunday', 'coffee',
  'chocolate', 'cookie', 'pizza', 'burger', 'pepper', 'orange', 'banana', 'strawberry', 'watermelon', 'mango123', 'bharat',
  'gujarat', 'ahmedabad', 'rajkot', 'surat', 'vadodara', 'cricket', 'virat', 'dhoni', 'sachin', 'rohit', 'mobile123',
  'android123', 'iphone123', 'samsung123', 'google123', 'facebook', 'instagram', 'youtube', 'whatsapp', 'windows123',
  'linux123', 'python123', 'java123', 'javascript123', 'react123', 'mysql123', 'mongodb123', 'coding123', 'student123',
  'college123', 'school123', 'university123', 'developer123', 'programmer123', 'security123', 'computer123', 'network123',
  'server123', 'database123', 'support123', 'manager123', 'family123', 'friend123', 'brother123', 'sister123',
  'mother123', 'father123', 'baby123', 'honey123', 'beautiful', 'handsome', 'happy123', 'smile123', 'music123',
  'guitar123', 'rockstar', 'pokemon', 'minecraft', 'fortnite', 'freefire', 'pubg123', 'gaming123', 'gamer123',
  'playstation', 'xbox123', 'password!', 'password@123', 'admin@123', 'Pass@123', 'Test@123', 'User@123', 'Welcome@123',
  'Hello@123', 'India@123', 'qwerty@123', 'abc@123', 'root123', 'guest123', 'test123', 'demo123', 'user123',
  'manager123', 'service123', 'developer123', 'student123', 'college123', 'password2026', 'admin2026', 'welcome2026',
  'hello2026', 'summer2026', 'love2026', 'india2026', '123456789!', '123456789@', 'qwerty!', 'admin!', 'welcome!',
  'hello!', 'secret!', 'guest!', 'test!', 'user!', 'login!', 'access!', 'default!', 'changeme!', 'dragon!',
  'monkey!', 'sunshine!', 'princess!', 'football!', 'master!', 'shadow!', 'superman!', 'batman!', 'starwars!',
  'trustno1!', 'india!', 'gujarat!', 'cricket!', 'student!', 'college!', 'python!', 'java!', 'react!', 'coding!',
  'computer!', 'mobile1234', 'android1234', 'iphone1234', 'google1234', 'facebook1234', 'instagram1234',
  'youtube1234', 'whatsapp1234', 'gmail1234', 'laptop123', 'desktop123', 'internet1234', 'website123',
  'software123', 'technology123', 'digital123', 'smartphone123', 'cloud123', 'email123', 'account123',
  'profile123', 'online123', 'offline123', 'gaming1234', 'minecraft123', 'fortnite123', 'freefire123',
  'pokemon123', 'starwars123', 'batman2026', 'superman2026', 'dragon2026', 'monkey2026', 'sunshine2026',
  'princess2026', 'shadow2026', 'freedom2026', 'secret2026', 'access2026', 'root2026', 'guest2026',
  'login2026', 'test2026', 'user2026', 'pass2026', 'baby2026', 'angel2026', 'family2026', 'friend2026',
  'music2026', 'coffee2026', 'chocolate2026', 'pizza2026', 'burger2026', 'summer2026!', 'winter2026!',
  'india2026!', 'admin2026!', 'password2026!', 'test2026!', 'user2026!', 'qwerty2026!', 'secure2026',
  'strong2026', 'safe2026', '123456789012', '1111111111', '0000000000', '101010', '202020', '303030',
  '404040', '505050', '606060', '707070', '808080', '909090', '11223344', '12344321', '1234554321', '12121212',
  '321321', '456456', '789789', '147258', '258369', '159753', '741852', '852963', '369258', '123789', '456789',
  '789123', '321654', '654987', '11235813', '31415926', '27182818', 'qwertyuiop!', 'asdfghjkl!', 'zxcvbnm!',
  'qazwsx!', '1q2w3e4r!', '1qaz2wsx!', 'adminadmin', 'administrator', 'administrator123', 'superuser',
  'superuser123', 'toor', 'toor123', 'operator', 'teacher123', 'education123', 'learning123', 'helloworld',
  'helloworld123', 'money123', 'success123', 'winner123', 'champion123', 'legend123', 'masterkey',
  'letmein123', 'opensesame', 'secretpassword', 'mypassword123', 'mysecret123', 'changeme123', 'default123', 'temporary123', 
  'temp123', 'backup123', 'recovery123', 'private123', 'public123', 'profile1234', 'account1234', 'application1234', 
  'hardware1234', 'technology1234', 'smart1234', 'outlook1234', 'hotmail1234', 'yahoo1234', 'message1234', 'chat1234', 
  'windows1234', 'linux1234', 'macbook1234', 'network1234', 'database1234', 'springboot1234', 'mongodb1234', 'cricket1234', 
  'football1234', 'baseball1234', 'hockey1234', 'gamer1234', 'virat1234', 'dhoni1234', 'sachin1234', 'rohit1234', 'michael1234',
   'jordan1234', 'charlie1234', 'donald1234', 'angel1234', 'baby1234', 'honey1234', 'king1234', 'queen1234', 'prince1234', 
   'power1234', 'stronger1234', 'success1234', 'millionaire123', 'business1234', 'opensesame1234', 'welcomehome123',
    'mypassword', 'mysecret', 'myaccount', 'mylogin', 'myname', 'myemail', 'myphone', 'myhome', 'myfamily', 'myfriend',
     'mycomputer', 'mywebsite', 'myprofile', 'myuser', 'myadmin', 'ilovemom', 'ilovedad', 'loveyou123', 'loveme123', 
     'love1234', 'love12345', 'baby2026', 'angel2026', 'family2026', 'friend2026', 'brother2026', 'sister2026', 'mother2026',
      'father2026', 'happy2026', 'smile2026', 'music2026', 'guitar2026', 'rockstar2026', 'monday2026', 'friday2026', 
      'sunday2026', 'august2026', 'january2026', 'february2026', 'march2026', 'april2026', 'june2026', 'july2026',
       'december2026', '1234567890123456', 'qwertyqwerty', 'asdfasdf', 'zxcvzxcv', 'passwordpassword', 'welcomehome123',
        'ilovemoney', 'millionaire', 'business123', 'winner', 'champion', 'legend', 'masterkey123', 'letmein1234', 
        'opensesame123', 'secretpassword123', 'myaccount123', 'myprofile123', 'mycomputer123', 'mywebsite123', 'temporary1234', 
        'recovery1234', 'backup1234', 'access1234', 'private1234', 'public1234', 'smartphone1234', 'gmail1234', 'outlook1234', 
        'facebook@123', 'instagram@123', 'google@123', 'gmail@123', 'youtube@123', 'twitter@123', 'linkedin@123', 'student@123',
         'college@123', 'developer@123', 'python@123', 'java@123', 'react@123', 'mysql@123', 'coding@123', 'security@123', 
         'network@123', 'database@123', 'server@123', 'admin@admin', 'user@user', 'test@test', 'guest@guest', 'root@root'
];
const SEQ = 'abcdefghijklmnopqrstuvwxyz0123456789qwertyuiopasdfghjklzxcvbnm';

function hasSequence(s) {
  const rev = [...SEQ].reverse().join('');
  for (let i = 0; i <= s.length - 3; i++) {
    const part = s.slice(i, i + 3);
    if (SEQ.includes(part) || rev.includes(part)) return true;
  }
  return false;
}

function crackTime(bits) {
  // Assumes an offline attack at 10 billion guesses per second, averaging half the search space.
  const s = Math.pow(2, Math.max(bits - 1, 0)) / 1e10;
  if (s < 1) return 'less than a second';
  if (s >= 31536000 * 1e9) return 'over a billion years';
  const units = [['year', 31536000], ['day', 86400], ['hour', 3600], ['minute', 60], ['second', 1]];
  for (const [name, size] of units) {
    if (s >= size) {
      const n = Math.round(s / size);
      return `${n.toLocaleString()} ${name}${n > 1 ? 's' : ''}`;
    }
  }
}

export function analyze(pw) {
  const lower = /[a-z]/.test(pw), upper = /[A-Z]/.test(pw), number = /\d/.test(pw), symbol = /[^A-Za-z0-9]/.test(pw);
  const pool = (lower ? 26 : 0) + (upper ? 26 : 0) + (number ? 10 : 0) + (symbol ? 33 : 0);
  const lc = pw.toLowerCase();
  const common = COMMON.some((w) => lc.includes(w));
  const repeat = /(.)\1{2,}/.test(pw);
  const sequence = hasSequence(lc);

  let bits = pw.length * Math.log2(pool || 1);
  if (repeat) bits *= 0.8;
  if (sequence) bits *= 0.8;
  if (common) bits = Math.min(bits, 20);

  const score = pw ? Math.min(100, Math.round((bits / 90) * 100)) : 0;
  const levelIndex = Math.max(0, LEVELS.findIndex((l) => score <= l.max));

  const checks = [
    { label: 'At least 12 characters', ok: pw.length >= 12 },
    { label: 'Uppercase letters (A–Z)', ok: upper },
    { label: 'Lowercase letters (a–z)', ok: lower },
    { label: 'Numbers (0–9)', ok: number },
    { label: 'Special characters (@ # $ !)', ok: symbol },
    { label: 'Not a common password', ok: !common },
    { label: 'No obvious sequences or repeats', ok: !sequence && !repeat },
  ];

  const tips = [];
  if (pw.length < 12) tips.push('Use at least 12 characters. Length helps more than anything else.');
  if (!upper) tips.push('Add uppercase letters.');
  if (!lower) tips.push('Add lowercase letters.');
  if (!number) tips.push('Add numbers.');
  if (!symbol) tips.push('Add special characters.');
  if (common) tips.push('Avoid common words and known passwords.');
  if (sequence) tips.push('Avoid sequences such as abc, 123 or qwe.');
  if (repeat) tips.push('Avoid repeating the same character.');
  if (score < 80) tips.push('A password manager can create and remember long random passwords for you.');

  return {
    score, levelIndex, label: LEVELS[levelIndex].label, color: LEVELS[levelIndex].color,
    checks, tips, crackTime: crackTime(bits)
  };
}

const SETS = {
  lower: 'abcdefghijklmnopqrstuvwxyz',
  upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  number: '0123456789',
  symbol: '!@#$%^&*()-_=+[]{};:,.?',
};

function randomInt(n) {
  const limit = Math.floor(2 ** 32 / n) * n;
  const buf = new Uint32Array(1);
  do { crypto.getRandomValues(buf); } while (buf[0] >= limit);
  return buf[0] % n;
}

export function generate(length, options) {
  const sets = Object.keys(options).filter((k) => options[k]).map((k) => SETS[k]);
  if (!sets.length) return '';
  const all = sets.join('');
  const out = sets.map((s) => s[randomInt(s.length)]);
  while (out.length < length) out.push(all[randomInt(all.length)]);
  for (let i = out.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out.slice(0, length).join('');
}

export const levelOf = (score) => LEVELS[Math.max(0, LEVELS.findIndex((l) => score <= l.max))];
