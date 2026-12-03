const fromCurrency = document.querySelector(".converter-container #from");
const toCurrency = document.querySelector(".converter-container #to");

const init = async () => {
    try {
        const res = await fetch('https://www.floatrates.com/daily/usd.json');
        const data = await res.json();

        if (res.ok) {
            for (const currencyCode in data) {
                const currencyInfo = data[currencyCode];
                const { code, name } = currencyInfo;
                console.log("Code: ", code);
                console.log("Name: ", name);

                const option1 = document.createElement("option");
                option1.value = code;
                option1.textContent = `${code} - ${name}`;

                const option2 = option1.cloneNode(true);

                fromCurrency.appendChild(option1);
                toCurrency.appendChild(option2);

            }
            toCurrency.value = toCurrency.option[1].value
        }
    } catch (error) {
        console.log("Error loading currency data");
    }
}
init();