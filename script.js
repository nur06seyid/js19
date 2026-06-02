const cryptoData = [
    ["Биткоин","BTC","9685","2,83%"],
    ["Эфириум","ETH","210,5","6,17%"],
    ["Рипл","XRP","0,2812","-2,47%"],
    ["Bitcoin Cash","BCH","441,4","5,01%"],
    ["Bitcoin SV","BSV","303,17","5,53%"],
    ["Лайткоин","LTC","74,935","4,25%"],
    ["Tether","USDT","0,9994","-0,01%"],
    ["EOS","EOS","4,6161","3,15%"],
    ["Binance Coin","BNB","19,824","3,82%"],
    ["Cardano","ADA","0,060389","2,93%"],
    ["Tezos","XTZ","2,1247","-6,12%"],
    ["Эфириум Классик","ETC","12,5988","4,09%"],
    ["Stellar","XLM","0,07034","4,10%"],
    ["Monero","XMR","79,523","3,45%"],
    ["TRON","TRX","0,020881","5,21%"]
];

const table = document.getElementById("cryptoTable");

cryptoData.forEach(item => {
    const row = document.createElement("tr");

    row.innerHTML = `
        <td>${item[0]}</td>
        <td>${item[1]}</td>
        <td>${item[2]}</td>
        <td class="${item[3].includes('-') ? 'down' : 'up'}">${item[3]}</td>
    `;

    table.appendChild(row);
});