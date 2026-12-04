const exchangeRates = { usd: 1 };
const fromCurrency = document.querySelector(".converter-container #from");
const toCurrency = document.querySelector(".converter-container #to");
const inputAmount = document.querySelector(".converter-container #input-amount");
const result = document.querySelector(".converter-container .results");
const swapbtn = document.querySelector(".converter-container .swipe")

const init = async () => {
    try {
        const res = await fetch('https://www.floatrates.com/daily/usd.json');
        const data = await res.json();

        if (res.ok) {
            for (const currencyCode in data) {
                const currencyInfo = data[currencyCode];
                const { code, name } = currencyInfo;
                // console.log("Code: ", code);
                // console.log("Name: ", name);

                exchangeRates[currencyCode] = currencyInfo.rate

                const option1 = document.createElement("option");
                option1.value = code;
                option1.textContent = `${code} - ${name}`;

                const option2 = option1.cloneNode(true);

                fromCurrency.appendChild(option1);
                toCurrency.appendChild(option2);

            }
            // console.log(exchangeRates)

            toCurrency.value = toCurrency.options[1].value;
            convert();
        }
    } catch (error) {
        console.log("Error loading currency data");
    }
}
init();

const convert = () => {
    // console.log("convert ran", inputAmount.value, fromCurrency.value, toCurrency.value)
    const inputValue = parseFloat(inputAmount.value);
    const fromCurrencyValue = fromCurrency.value.toLowerCase();
    const toCurrencyValue = toCurrency.value.toLowerCase();

    const convertedValue =
        (inputValue * exchangeRates[toCurrencyValue]) / exchangeRates[fromCurrencyValue];

    // this fromattedValue was by meta ai that gave me the logic and line of code and i typed it
    let formattedValue;
    if (convertedValue < 1) { formattedValue = convertedValue.toFixed(4) }
    else {
        formattedValue = convertedValue.toFixed(2)
    }


    const resultValue = `<span class ='result-currency'>${toCurrencyValue}</span> ${formattedValue} `


    result.innerHTML = isNaN(convertedValue) ? "Invalid Input" : resultValue;
}


toCurrency.addEventListener("change", convert);
fromCurrency.addEventListener("change", convert);
inputAmount.addEventListener("input", convert);

swapbtn.addEventListener("click", () => {
    const fromCurrencyValue = fromCurrency.value;
    const toCurrencyValue = toCurrency.value

    fromCurrency.value = toCurrencyValue;
    toCurrency.value = fromCurrencyValue;

    convert();
});