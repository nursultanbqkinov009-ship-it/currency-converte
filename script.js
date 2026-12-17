const API_URL = 'https://open.er-api.com/v6/latest/USD';
const CODES = ['USD', 'EUR', 'KGS', 'RUB', 'KZT', 'UZS', 'GBP', 'CNY', 'TRY', 'JPY'];

const amount = document.getElementById('amount');
const result = document.getElementById('result');
const from = document.getElementById('from');
const to = document.getElementById('to');
const rateText = document.getElementById('rate');
const updated = document.getElementById('updated');

let rates = null; // курсы относительно доллара

// заполняем списки валют
CODES.forEach(code => {
  from.add(new Option(code, code));
  to.add(new Option(code, code));
});
from.value = 'USD';
to.value = 'KGS';

async function loadRates() {
  try {
    const response = await fetch(API_URL);
    const data = await response.json();
    if (data.result !== 'success') throw new Error('API error');
    rates = data.rates;
    updated.textContent = 'Курс обновлён: ' +
      new Date(data.time_last_update_unix * 1000).toLocaleDateString('ru-RU');
    convert();
  } catch (error) {
    rateText.textContent = 'Не удалось загрузить курсы. Проверьте интернет и обновите страницу.';
  }
}

function convert() {
  if (!rates) return;
  const rate = rates[to.value] / rates[from.value];
  const value = Number(amount.value);
  result.value = value >= 0 ? (value * rate).toFixed(2) : '';
  rateText.textContent = `1 ${from.value} = ${rate.toFixed(4)} ${to.value}`;
}

document.getElementById('swap').addEventListener('click', () => {
  [from.value, to.value] = [to.value, from.value];
  convert();
});
amount.addEventListener('input', convert);
from.addEventListener('change', convert);
to.addEventListener('change', convert);

loadRates();
