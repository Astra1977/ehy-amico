import { test, expect, devices } from "@playwright/test";
test.setTimeout(90000);
const progress = (page) =>
  page.evaluate(() => JSON.parse(localStorage.getItem("ehy-amico:progress")));
const state = async (page, stage) =>
  (await progress(page)).adventures.cave[stage];
async function seed(page) {
  await page.goto("./");
  await page.evaluate(async () => {
    const { defaults, KEY } = await import("./js/progress.js");
    const s = defaults();
    for (const id of ["roach","runner","tetris","maze","memory","car","jurassic","time","atlas"]) {
      s.games[id] = { completed: 5, best: 777 };
    }
    s.settings.sound = true;
    s.adventures.atlas[1] = { souvenirs: ["ny"], mode: "veteran" };
    localStorage.setItem(KEY, JSON.stringify(s));
  });
  await page.reload();
  await page.goto("./#game/cave");
}
async function begin(page, stage, hard = false) {
  await page.locator(".game-toolbar select").selectOption(String(stage));
  await page
    .getByRole("button", { name: "Inizia partita", exact: true })
    .tap();
  if (hard)
    await page
      .getByRole("button", { name: "Investigatore", exact: true })
      .tap();
}
async function zone(page, n) {
  await page.locator(`button[data-zone="${n}"]`).tap();
}
async function code(page, answer) {
  for (const [i, name] of answer.entries()) {
    await page.getByRole("button", { name, exact: true }).tap();
    await page.locator(`[data-slot="${i}"]`).tap();
  }
}
async function beam(page, hard, stage) {
  await zone(page, 1);
  if (!(await state(page, stage)).lightOn)
    await page
      .getByRole("button", { name: "Accendi la torcia", exact: true })
      .tap();
  const p = await page.evaluate(
    async (hard) => (await import("./js/cave-data.js")).lightPuzzle(hard),
    hard,
  );
  for (let i = 0; i < p.mirrors.length; i++) {
    if ((await state(page, stage)).mirrors[i] !== p.mirrors[i].goal)
      await page
        .getByRole("button", { name: "Ruota specchio " + (i + 1), exact: true })
        .tap();
  }
  await expect(page.locator('[aria-label="Sensore attivo"]')).toBeVisible();
  if (stage === 2)
    await page.locator(".cave-scene").screenshot({
      path: `work/junior/cristalli-${hard ? "investigatore" : "esploratore"}.png`,
    });
}
async function finish(page, stage, hard = false) {
  if (stage === 1) {
    for (let i = 0; i < 3; i++) {
      await zone(page, i);
      await page.locator(`[data-clue="${i}"]`).tap();
    }
    const s = await state(page, stage),
      answer = await page.evaluate(
        async ({ seed, hard }) =>
          (await import("./js/cave-data.js")).doorPuzzle(seed, hard).order,
        { seed: s.seed, hard },
      );
    await code(page, answer);
    await page
      .getByRole("button", { name: "Aziona il portone", exact: true })
      .tap();
  }
  if (stage === 2) {
    await beam(page, hard, stage);
    await zone(page, 2);
    await page
      .getByRole("button", {
        name: "Attraversa la porta luminosa",
        exact: true,
      })
      .tap();
  }
  if (stage === 3) {
    await zone(page, 1);
    const s = await state(page, stage),
      p = await page.evaluate(
        async ({ seed, hard }) =>
          (await import("./js/cave-data.js")).floorPuzzle(seed, hard),
        { seed: s.seed, hard },
      );
    for (let i = s.floorStep + 1; i < p.rows; i++)
      await page.locator(`[data-step="${i}"][data-col="${p.path[i]}"]`).tap();
    await zone(page, 2);
    await page
      .getByRole("button", {
        name: "Esci dalla sala delle piastrelle",
        exact: true,
      })
      .tap();
  }
  if (stage === 4) {
    await zone(page, 0);
    const p = await page.evaluate(
        async (hard) => (await import("./js/cave-data.js")).bridgePuzzle(hard),
        hard,
      ),
      used = new Set();
    for (let i = 0; i < p.teeth.length - 1; i++) {
      const id = p.inventory.findIndex(
        (t, j) => !used.has(j) && t === p.teeth[i + 1],
      );
      used.add(id);
      await page.locator(`[data-gear="${id}"]`).tap();
      await page.locator(`[data-gear-slot="${i}"]`).tap();
    }
    await zone(page, 1);
    for (let i = 0; i < p.targets.length; i++)
      for (let n = 0; n < p.targets[i]; n++)
        await page
          .getByRole("button", {
            name: "Aggiungi pietra " + (i + 1),
            exact: true,
          })
          .tap();
    await page
      .getByRole("button", { name: "Solleva la leva", exact: true })
      .tap();
    await zone(page, 2);
    await page.locator(".cave-game").screenshot({
      path: `work/junior/ponte-${hard ? "investigatore" : "esploratore"}.png`,
    });
    await page
      .getByRole("button", { name: "Attraversa il ponte", exact: true })
      .tap();
  }
  if (stage === 5) {
    const p = await progress(page),
      a = p.adventures.cave[1].discovery.order,
      m = p.adventures.cave[3].discovery.motif,
      answer = hard ? [a[0], m[1], a.at(-1), m.at(-1)] : [a[0], m[1], a.at(-1)];
    await code(page, answer);
    await beam(page, hard, stage);
    await zone(page, 2);
    const d = p.adventures.cave;
    for (let n = 0; n < d[4].discovery.gears; n++)
      for (const color of d[2].discovery.colors)
        await page
          .getByRole("button", { name: "Suona " + color, exact: true })
          .tap();
    await page
      .getByRole("button", { name: "Apri il santuario", exact: true })
      .tap();
    expect((await state(page, 5)).won).toBe(false);
    await page
      .getByRole("button", { name: "Recupera il quinto tesoro", exact: true })
      .tap();
  }
  await expect(page.locator(".game-play")).toHaveAttribute("data-state", "won");
}

for (const [device, label] of [["Pixel 7","android"], ["iPhone 13","iphone"]])
  for (const landscape of [false,true]) test.describe(label + (landscape ? " orizzontale" : " verticale"),()=>{
    const {defaultBrowserType, ...profile}=devices[device];
    test.use({...profile, viewport: landscape ? {width:profile.viewport.height,height:profile.viewport.width} : profile.viewport});
    test("cinque missioni solo tap, aiuti, ripresa e cinque tesori",async({page,context})=>{
      const errors=[];
      page.on("pageerror",e=>errors.push(e.message));
      await page.addInitScript(()=>{
        window.caveNotes=0;
        const old=OscillatorNode.prototype.start;
        OscillatorNode.prototype.start=function(...args){window.caveNotes++;return old.apply(this,args)};
      });
      await seed(page);
      const preserved=await progress(page);
      for(let stage=1;stage<=5;stage++){
        await begin(page,stage);
        const before=(await state(page,stage)).moves;
        const hints=[];
        for(let i=0;i<3;i++){await page.getByRole("button",{name:"Aiutami",exact:true}).tap();hints.push(await page.locator("#cave-guidance").innerText())}
        expect(new Set(hints).size).toBe(3);
        expect((await state(page,stage)).moves).toBe(before);
        expect(await page.locator("[data-drag]").count()).toBe(0);
        if(stage===1){
          for(let i=0;i<3;i++){await zone(page,i);await page.locator('[data-clue="'+i+'"]').tap()}
          const token=page.getByRole("button",{name:"onda",exact:true});
          await token.tap();
          await expect(token).toHaveAttribute("aria-pressed","true");
          await expect(page.locator('[data-slot="0"]')).toBeEnabled();
          await page.locator('[data-slot="0"]').tap();
          expect((await state(page,1)).code[0]).toBe("onda");
          await page.reload();await page.getByRole("button",{name:"Inizia partita",exact:true}).tap();
          expect((await state(page,1)).code[0]).toBe("onda");
        }
        if(stage===3){
          await zone(page,1);
          const f=await page.evaluate(async()=> (await import("./js/cave-data.js")).floorPuzzle(0,false));
          await page.locator('[data-step="1"][data-col="'+f.path[1]+'"]').tap();
          const wrong=[0,1,2,3,4].find(c=>Math.abs(c-f.path[1])<=1 && c!==f.path[2]);
          for(let i=0;i<4;i++)await page.locator('[data-step="2"][data-col="'+wrong+'"]').tap();
          expect((await state(page,3)).floorStep).toBe(1);
          expect((await state(page,3)).errors).toBe(0);
        }
        if(stage===2) await zone(page,1);
        if(stage===1) await page.getByRole("button",{name:"onda",exact:true}).tap();
        if(stage===4) await page.locator('[data-gear="0"]').tap();
        await page.locator(".cave-game").scrollIntoViewIfNeeded();
        await page.locator(".cave-game").screenshot({path:"work/junior/"+label+"-"+(landscape?"orizzontale":"verticale")+"-missione-"+stage+".png"});
        expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
        await finish(page,stage);
      }
      const after=await progress(page);
      expect(after.games.cave.completed).toBe(5);
      expect(after.games.cave.best).toBe(2000);
      for(const id of Object.keys(preserved.games).filter(id=>id!=="cave"))
        expect(after.games[id]).toEqual(preserved.games[id]);
      expect(after.adventures.atlas).toEqual(preserved.adventures.atlas);
      expect(Object.values(after.adventures.cave).every(s=>s.won && s.errors===0)).toBe(true);
      expect(await page.evaluate(()=>window.caveNotes)).toBeGreaterThan(0);
      await page.evaluate(()=>navigator.serviceWorker.ready);
      await context.setOffline(true);
      await page.reload();
      await page.getByRole("button",{name:"Inizia partita",exact:true}).tap();
      await expect(page.locator(".cave-victory")).toBeVisible();
      await page.goto("./#rewards");
      await expect(page.locator(".stats")).toContainText("50/60");
      await expect(page.locator(".stats")).toContainText("10/12");
      expect(errors).toEqual([]);
    });
  });
