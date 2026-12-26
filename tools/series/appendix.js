// Static diagrams. Use the exact observations and denominators in the films.
import { prices, oven, inBasket } from "../../src/hold/figures.js";
import { change, m2 } from "../../src/breaks/figures.js";
import { periods } from "../../src/drop/figures.js";

export function appendix({ de, annual, extras, extraKeys, page, heading, link, passage }) {
  const num = (n, digits = 1) => n.toLocaleString(de ? "de-DE" : "en-GB", { minimumFractionDigits: digits, maximumFractionDigits: digits });
  const diagram = (id, label, values, start, top, tags, unit, step = 1) => {
    const w = 720, h = 234, left = 54, width = 632, base = 193, height = 145;
    const px = i => left + width * i / (values.length - 1);
    const py = n => base - height * n / top;
    const path = values.map((n, i) => (i ? "L" : "M") + px(i) + " " + py(n)).join(" ");
    const ticks = Array.from({ length: 5 }, (_, i) => i * top / 4);
    return `<figure>
      <figcaption>${label}<span>${unit}</span></figcaption>
      <svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}, ${unit}">
        <desc>${values.map((n, i) => start + i + " · " + num(n, id === "btc" ? 2 : 1)).join(", ")}</desc>
        <defs>
          <linearGradient id="${id}${de}" x2="0" y2="1">
            <stop offset="0" stop-color="#83d8c8" stop-opacity=".55"/>
            <stop offset="1" stop-color="#347c80" stop-opacity=".065"/>
          </linearGradient>
        </defs>
        ${ticks.map(n => `<path d="M${left} ${py(n)}h${width}" stroke="#c3e3db" stroke-opacity=".22"/>
          <text x="${left - 10}" y="${py(n) + 5}" text-anchor="end">${n}</text>`).join("")}
        <path d="${path}L${px(values.length - 1)} ${base}L${left} ${base}Z" fill="url(#${id}${de})"/>
        <path d="${path}" fill="none" stroke="#aadacb" stroke-linejoin="round" stroke-width="2.8"/>
        ${id === "btc" ? `<path d="M${px(2023 - start)} ${py(values[2023 - start])} L${px(2024 - start)} ${py(values[2024 - start])}" fill="none" stroke="#ffd28c" stroke-width="4" stroke-linecap="round"/>` : ""}
        ${values.map((n, i) => {
          const key = tags.includes(i + start);
          const at = i === 0 ? "start" : i === values.length - 1 ? "end" : "middle";
          return `<circle cx="${px(i)}" cy="${py(n)}" r="${key ? 5 : 2.5}" fill="${key ? "#ffd28c" : "#c5eae0"}"/>
            ${key ? `<text x="${px(i)}" y="${py(n) + (id === "btc" && i + start === 2025 ? 26 : -13)}" class="peak" text-anchor="${at}">${num(n, id === "btc" ? 2 : 1)}</text>` : ""}
            ${!(i % step) || i === values.length - 1 ? `<text x="${px(i)}" y="219" class="${id === "btc" && ((i % 3 && i < 13) || i === 12) ? "skip" : ""}" text-anchor="middle">${start + i}</text>` : ""}`;
        }).join("")}
      </svg></figure>`;
  };
  const make = (i, intro, picture, paragraphs, references) => page(extraKeys[i], 21 + i,
    heading("ABC"[i], de ? "Rechenwege" : "The numbers") +
    `<h2>${extras[i]}</h2><p class="lead">${intro}</p>${picture}
      <div class="explain">${paragraphs.map(([title, text]) => `<div><h3>${title}</h3><p>${text}</p></div>`).join("")}</div>
      <div class="sources"><strong>${de ? "Zum Nachprüfen" : "Check the work"}</strong>${references}</div>`, "appendix");
  const workbook = de ? '<a href="Daten/Rechenwege.xlsx" download>Rechenwege · XLSX ↓</a>' : '<a href="Daten/Rechenwege.xlsx" download>Workbook in German · XLSX ↓</a>';
  const chart = de ? '<a href="Daten/Schwankungen.csv" download>Jahresdaten · CSV ↓</a>' : '<a href="Daten/Schwankungen.csv" download>Annual figures · CSV ↓</a>';
  const at = (name, n) => link(name, `Film ${n} · ${de ? "Quellen" : "sources"}`);
  const a = make(0, de
    ? "Auf dem Schein steht sein Nennwert. Was Ida dafür kaufen kann und wie lange sie dafür arbeitet, sind zwei weitere Größen."
    : "A banknote has a face value. What Ida can buy with it and how long she works for it are two more things we can measure.",
    diagram("cpi", de ? "Deutschland · Verbraucherpreisindex" : "Germany · Consumer price index", prices, 2002, 140, [2002, 2010, 2020, 2025], "2020 = 100", 4), de ? [
      ["Der Vergleich braucht ein Bezugsjahr", `Die durchschnittlichen Preise stiegen von 2002 bis 2025 um ${num(100 * (prices.at(-1) / prices[0] - 1))} %. Die Kaufkraft eines unverzinsten Euro sank um ${num(100 * (1 - prices[0] / prices.at(-1)))} %. Die beiden Rechnungen tauschen Zähler und Nenner. Der Index ist ein gewichteter Durchschnitt. Er bildet weder einen einzelnen Haushalt noch die Geldmenge ab.`],
      ["Wie der Fortschritt bei Ida ankommt", `Modell der Backstube. Für ${oven.purse} Münzen bekommt Ida erst ${inBasket(oven.initial)}, dann ${inBasket(oven.improved)} Brote. Dafür müssen die Bäcker den Vorteil weitergeben können und wollen. Höhere Materialkosten oder eine stärker wachsende Nachfrage könnten den Stückpreis auch steigen lassen.`],
      ["Eine unveränderte Rate", "Wenn die Einnahmen eines Haushalts von 1.000 auf 800 Sats fallen, steigt der Anteil einer festen Rate von 100 Sats von 10 % auf 12,5 %. Entscheidend ist das Verhältnis von Schuldendienst und Einkommen, auch in einer Bitcoin-Wirtschaft."],
    ] : [
      ["Choose a base year", `Average prices rose ${num(100 * (prices.at(-1) / prices[0] - 1))}% between 2002 and 2025. The purchasing power of a euro held without interest fell ${num(100 * (1 - prices[0] / prices.at(-1)))}%. The two calculations switch the numerator and denominator. The index is a weighted average. It measures neither one household’s experience nor the money supply.`],
      ["How productivity reaches Ida", `In the bakery model ${oven.purse} coins initially buy ${inBasket(oven.initial)} loaves, then ${inBasket(oven.improved)}. Bakers must be willing and able to pass the benefit along. Higher material costs or even faster growth in demand might raise the price instead.`],
      ["A payment fixed in sats", "If household income falls from 1,000 to 800 sats, a fixed payment of 100 sats rises from 10% to 12.5% of income. The ratio of debt service to income matters in a Bitcoin economy too."],
    ], at("hold", "08") + at("breaks", "12") + at("morning", "18") + workbook);
  const b = make(1, de
    ? "Eine Bilanz zeigt, wie ein Guthaben entsteht. Wer es zuerst ausgibt und was er dafür bekommt, ist eine zweite Frage."
    : "A balance sheet can show how a deposit comes into existence. Who spends it first and what it buys are separate questions.",
    diagram("m2", de ? "USA · M2 im Dezember" : "US · M2 in December", m2.map(v => v / 1000), 2019, 24, [2019, 2021, 2023, 2025],
      de ? "Billionen US-Dollar" : "US$ trillions"), de ? [
      ["Bestand", `M2NS, Monatsdurchschnitt ohne Saisonbereinigung. 22.476,6 ÷ 15.459,4 − 1 ergibt von 2019 bis 2025 rund +${num(change(2019, 2025))} %. Zwischen Dezember 2022 und Dezember 2023 sind es ${num(change(2022, 2023))} %. Beides sind Veränderungen über den jeweiligen Zeitraum.`],
      ["Verteilung", "Ein Zugangsvorteil beim Kredit kann Vermögen konzentrieren. Bei Bitcoin ist die Ausgabe der Basiseinheit an überprüfbare Regeln gebunden. Wer hält die Bestände? Wer betreibt die Verwahrung? Diese Machtfragen bleiben offen. Selbstverwahrung und unabhängiges Prüfen können die Abhängigkeit von einem Anbieter verringern."],
      ["Maastricht", "Für 2003 meldete Eurostat am 16. März 2004 Defizite von 3,9 % des BIP für Deutschland und 4,1 % für Frankreich. Die Schuldenstände lagen bei 64,2 % und 63,0 %. Am 13. Juli 2004 hob der EuGH die Teile der Ratsschlussfolgerungen auf, die die Verfahren aussetzten und frühere Empfehlungen änderten. Das Urteil betraf das Verfahren."],
    ] : [
      ["Stock", `M2NS, monthly averages without seasonal adjustment. From 2019 to 2025, 22,476.6 ÷ 15,459.4 − 1 gives about +${num(change(2019, 2025))}%. From December 2022 to December 2023 the change is ${num(change(2022, 2023))}%. Both figures measure change over the stated interval.`],
      ["Distribution", "Preferential access to credit can concentrate wealth. Bitcoin ties issuance of its base unit to verifiable rules. Who owns the existing funds? Who controls custody? These questions of power remain open. Holding funds directly and verifying independently can reduce reliance on one provider."],
      ["Maastricht", "On 16 March 2004 Eurostat reported 2003 deficits of 3.9% of GDP for Germany and 4.1% for France, with debt ratios of 64.2% and 63.0%. On 13 July 2004 the Court of Justice annulled the parts of the Council conclusions that held the procedures in abeyance and modified earlier recommendations. The ruling concerned the procedure."],
    ], at("breaks", "12") + workbook);
  const days = annual.reduce((sum, r) => sum + r[1], 0);
  // Two equal groups of seven calendar years. Describe the centre
  // of each group without letting either extreme dominate the comparison.
  const middle = rows => num(rows.map(r => r[2]).sort((a, b) => a - b)[3], 2);
  const early = middle(annual.slice(0, 7)), late = middle(annual.slice(7));
  const rises = annual.slice(1).filter((row, i) => row[2] > annual[i][2]).length;
  const [before, after] = periods;
  const count = num(before.days.length, 0), first = num(before.median, 2), second = num(after.median, 2);
  const c = make(2, de
    ? "Wird ein junges Geld mit der Zeit ruhiger? Ein Vergleich von 14 Jahren zeigt mehr als der Abstand zwischen zwei einzelnen Jahren."
    : "Can a young form of money grow steadier over time? Fourteen years of data tell us more than two hand-picked years.",
    diagram("btc", "Bitstamp · BTC/USD", annual.map(r => r[2]), annual[0][0], 160, [2013, 2017, 2021, 2024, 2025],
      de ? "Schwankung pro Jahr in %" : "Annualised volatility, %"), de ? [
      ["Die Messung", `Die Kurve beruht auf ${num(days, 0)} Tagesrenditen. Ohne die vier Vergleiche rund um die Handelspause vom 6. bis 8. Januar 2015 steigt der Wert für 2015 von 71,12 % auf 71,27 %.`],
      ["Das mittlere Jahr", `Sortiere die Werte von 2012 bis 2018 nach Größe. Der vierte, der Median, liegt bei ${early} %. Für 2019 bis 2025 sind es ${late} %. In ${rises} von 13 Vergleichen stieg die Schwankung, etwa 2024.`],
      ["Der typische Tag", `Von je ${count} Tagen bewegte sich der Kurs zuerst an ${before.jumps}, später an ${after.jumps} Tagen um mehr als 10 %. Die mittlere Bewegung aller Tage, nach Größe sortiert, sank nur von ${first} % auf ${second} %.`],
      ["Was erklärt den Rückgang?", "Um Markttiefe als Ursache zu prüfen, bräuchte man unter anderem zeitgleiche Gebote an mehreren Börsen. Ein Kurs verrät weder die Zahl der Besitzer noch die Häufigkeit ihrer Zahlungen."],
    ] : [
      ["The measure", `The chart uses ${num(days, 0)} daily returns. Leaving out the four comparisons affected by the trading halt on 6–8 January 2015 changes the 2015 figure from 71.12% to 71.27%.`],
      ["The middle year", `Sort the 2012 to 2018 figures by size. The fourth, the median, is ${early}%. For 2019 to 2025 it is ${late}%. Volatility rose in ${rises} out of 13 comparisons, including 2024.`],
      ["A typical day", `Each period has ${count} days. Moves of more than 10% occurred on ${before.jumps} days in the first period and ${after.jumps} in the second. The median size of the daily move fell only slightly, from ${first}% to ${second}%.`],
      ["What explains the decline?", "Testing the role of market depth would require simultaneous bids on several exchanges, among other data. A price alone tells us neither the number of holders nor how often they pay each other."],
    ], at("drop", "11") + passage("drop", "days", de ? "Im Film" : "In the film") + chart + workbook);
  return a + b + c;
}
