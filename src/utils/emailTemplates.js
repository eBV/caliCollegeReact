const BBALL_SUBJECT = "Recruitment Inquiry: Malik Vaden | Class of 2026 | 12.4 PPG / 4.8 RPG | Wooster HS (NV)";

const bbballBody = (coachLastName) => {
  const salutation = coachLastName ? `Dear Coach ${coachLastName},` : 'Dear Coach,';
  return `${salutation}

My name is Malik Vaden, and I am a 5'11" Senior Small Forward/Guard at Wooster High School. I am writing to formally express my interest in your basketball program.

Throughout my varsity career, I have focused on being a versatile, two-way player. This season, I have increased my production to 12.4 points, 4.8 rebounds, and 2.0 assists per game. I pride myself on my efficiency and my ability to contribute on both ends of the floor, averaging nearly 2 steals per game over my career.

My goal is to bring this same work ethic and consistency to a collegiate program. You can review my full game-by-game statistics and career totals here:
https://www.maxpreps.com/nv/reno/wooster-colts/athletes/malik-vaden/basketball/stats/?careerid=9nfc63bvo76aa

I would welcome the opportunity to speak with you about how I can contribute to your team's success. Thank you for your time.

Sincerely,

Malik Vaden
Class of 2026 | Wooster High School
[Phone Number]
[Email Address]`;
};

const BASEBALL_SUBJECT = "Recruitment Inquiry: Malik Vaden | Class of 2026 | CF | .306 Career Varsity AVG";

const baseballBody = (coachLastName) => {
  const salutation = coachLastName ? `Dear Coach ${coachLastName},` : 'Dear Coach,';
  return `${salutation}

My name is Malik Vaden, and I am a Senior Center Fielder at Wooster High School in Reno, Nevada. I am reaching out to share my career performance data and express my strong interest in joining your baseball program.

I have been a consistent contributor to the Wooster Varsity lineup since my freshman year. Over 78 varsity games, I have maintained a .306 career batting average with 63 hits and 31 RBIs. My most recent full seasons include a .354 AVG as a sophomore and a .338 AVG as a junior. I am a reliable outfielder with the plate discipline to maintain a high on-base percentage.

I am looking for a program where I can continue to develop my skills and help the team compete at a high level. My full career stats and season logs are available here:
https://www.maxpreps.com/nv/reno/wooster-colts/athletes/malik-vaden/baseball/stats/?careerid=9nfc63bvo76aa

I would appreciate any information you can provide regarding your recruitment process or upcoming scout days. Thank you for your consideration.

Best regards,

Malik Vaden
Class of 2026 | Wooster High School
[Phone Number]
[Email Address]`;
};

function lastName(fullName) {
  if (!fullName) return '';
  const parts = fullName.trim().split(' ');
  return parts[parts.length - 1];
}

export function sendBasketball(coachEmail, coachName) {
  const ln = lastName(coachName);
  const subject = encodeURIComponent(BBALL_SUBJECT);
  const body = encodeURIComponent(bbballBody(ln));
  window.location.href = `mailto:${coachEmail || ''}?subject=${subject}&body=${body}`;
}

export function sendBaseball(coachEmail, coachName) {
  const ln = lastName(coachName);
  const subject = encodeURIComponent(BASEBALL_SUBJECT);
  const body = encodeURIComponent(baseballBody(ln));
  window.location.href = `mailto:${coachEmail || ''}?subject=${subject}&body=${body}`;
}
