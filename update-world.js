const fs = require("fs");

// 読み込み
const world = JSON.parse(fs.readFileSync("world.json", "utf8"));
const citizens = JSON.parse(fs.readFileSync("citizens.json", "utf8"));
const news = JSON.parse(fs.readFileSync("news.json", "utf8"));
const history = JSON.parse(fs.readFileSync("history.json", "utf8"));


// =====================
// 日付を進める
// =====================

world.day++;

if (world.day > 360) {
    world.day = 1;
    world.year++;
}


// =====================
// イベント候補
// =====================

const events = [
    "birth",
    "death",
    "marriage",
    "migration",
    "good_harvest",
    "bad_harvest",
    "monster_attack",
    "new_shop"
];

const event = events[Math.floor(Math.random() * events.length)];

let newsText = "";


// =====================
// イベント処理
// =====================

switch (event) {

    case "birth":

        world.population++;

        newsText = "新しい命が誕生した";

        break;


    case "death":

        world.population--;

        newsText = "住民が1名死亡した";

        break;


    case "marriage":

        newsText = "王都で結婚式が行われた";

        break;


    case "migration":

        newsText = "住民の移住が確認された";

        break;


    case "good_harvest":

        newsText = "北村で豊作が報告された";

        break;


    case "bad_harvest":

        newsText = "南村で不作が発生した";

        break;


    case "monster_attack":

        newsText = "街道で魔物被害が発生した";

        break;


    case "new_shop":

        newsText = "王都に新たな商店が開店した";

        break;
}


// =====================
// ニュース追加
// =====================

news.unshift({
    year: world.year,
    day: world.day,
    text: newsText
});

// 最新50件だけ保持
news.splice(50);


// =====================
// 保存
// =====================

fs.writeFileSync(
    "world.json",
    JSON.stringify(world, null, 2)
);

fs.writeFileSync(
    "news.json",
    JSON.stringify(news, null, 2)
);

console.log("更新完了");
