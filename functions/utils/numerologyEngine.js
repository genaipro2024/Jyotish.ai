// numerologyEngine.js

const numerologyMeanings = {
  1: "Leadership, independence, and individuality.",
  2: "Cooperation, balance, and sensitivity.",
  3: "Creativity, joy, and expression.",
  4: "Stability, discipline, and hard work.",
  5: "Adventure, freedom, and change.",
  6: "Responsibility, love, and nurturing.",
  7: "Spirituality, analysis, and wisdom.",
  8: "Power, success, and material mastery.",
  9: "Compassion, service, and humanitarianism.",
};

// 🔢 Helper: Reduce to single digit (except 11, 22 – master numbers)
const reduceToSingleDigit = (num) => {
  while (num > 9 && num !== 11 && num !== 22) {
    num = num
      .toString()
      .split("")
      .reduce((sum, digit) => sum + parseInt(digit), 0);
  }
  return num;
};

// 🔤 Convert name to number (A=1, B=2,... I=9, J=1...)
const letterToNumber = (char) => {
  const code = char.toUpperCase().charCodeAt(0);
  if (code >= 65 && code <= 90) {
    return ((code - 65) % 9) + 1;
  }
  return 0;
};

const getDestinyNumber = (fullName) => {
  const letters = fullName.replace(/[^A-Za-z]/g, "").split("");
  const total = letters.reduce((sum, ch) => sum + letterToNumber(ch), 0);
  return reduceToSingleDigit(total);
};

const getPersonalityNumber = (fullName) => {
  const consonants = fullName
    .replace(/[^A-Za-z]/g, "")
    .split("")
    .filter(
      (ch) => !"AEIOUaeiou".includes(ch)
    );
  const total = consonants.reduce((sum, ch) => sum + letterToNumber(ch), 0);
  return reduceToSingleDigit(total);
};

const getLifePathNumber = (dobStr) => {
  const digits = dobStr.replace(/[^0-9]/g, "").split("");
  const total = digits.reduce((sum, d) => sum + parseInt(d), 0);
  return reduceToSingleDigit(total);
};

export const calculateNumerology = (name, dob) => {
  const lifePath = getLifePathNumber(dob);
  const destiny = getDestinyNumber(name);
  const personality = getPersonalityNumber(name);

  return {
    name,
    dob,
    lifePath: {
      number: lifePath,
      meaning: numerologyMeanings[lifePath],
    },
    destiny: {
      number: destiny,
      meaning: numerologyMeanings[destiny],
    },
    personality: {
      number: personality,
      meaning: numerologyMeanings[personality],
    },
  };
};
