const axios =  require('axios');

const FIXER_API_KEY = '0783bc937b71f1e237217abb59e1981f';
const FIXER_API_URL = `http://data.fixer.io/api/latest?access_key=${FIXER_API_KEY}`;

const REST_COUNTRIES_API_URL = 'https://restcountries.com/v3.1/currency';

// Fetch data about currencies from Fixer.io
const getExchangeRate = async (fromCurrency, toCurrency) => {
  try {
    const { data: { rates }} = await axios.get(FIXER_API_URL);
  
    const euro = 1 / rates[fromCurrency];
    const getExchangeRate = euro * rates[toCurrency];
  
    return getExchangeRate;
    
  } catch (error) {
    throw new Error(`Unable to get exchange rate for ${fromCurrency} and ${toCurrency}.`);
  }
};

// getExchangeRate('USD', 'EUR');


// Fetch data about countries using a specific currency code

const getCountries = async (currencyCode) => {
  try {
    const { data } = await axios.get(`${REST_COUNTRIES_API_URL}/${currencyCode}`);

    return data.map(({ name }) => name.common);
    
  } catch (error) {
    throw new Error(`Unable to get countries that use ${currencyCode}.`);
  }

};

// getCountries('USD');

const convertCurrency = async (fromCurrency, toCurrency, amount) => {
  fromCurrency = fromCurrency.toUpperCase();
  toCurrency = toCurrency.toUpperCase();

  const [exchangeRate, countries] = await Promise.all([
    getExchangeRate(fromCurrency, toCurrency), 
    getCountries(toCurrency)]
  );
  
  const convertedAmount = (amount * exchangeRate).toFixed(2);

  return `${amount} ${fromCurrency} is worth ${convertedAmount} ${toCurrency}. You can spend these in the following countries: ${countries.join(', ')}`;
};

convertCurrency('USD', 'INR', 2000).then((message) => {
  console.log(message);
}).catch((e) => {
  console.log(e.message);
});