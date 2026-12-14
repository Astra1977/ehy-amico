import { test, expect } from "@playwright/test";
for (const width of [320, 390, 1440]) {
  test("speciali indipendenti, ritorno e archivio offline " + width, async ({ page, context }) => {
    await page.setViewportSize({ width, height: width === 1440 ? 1000 : 844 });
    const errors = [];
    page.on("pageerror", e => errors.push(e.message));
    await page.goto("./");
    await expect(page.locator("#offline")).toContainText("Zaino pronto");
    const featured = page.locator(".featured-card");
    await expect(featured).toHaveCount(2);
    await expect(featured.nth(0)).toContainText("Speciale Natale 2026");
    await expect(featured.nth(1)).toContainText("Nuova avventura");
    await expect(page.locator(".card")).toHaveCount(12);
    if (width < 600) {
      const box = await featured.nth(1).boundingBox();
      expect(box.y + box.height).toBeLessThan(844);
    }
    const archive = await page.evaluate(async () => {
      const { defaults, KEY, BACKUP } = await import("./js/progress.js");
      const data = defaults();
      let n = 0;
      for (const game of Object.values(data.games)) {
        if (n++ < 10) Object.assign(game, { completed: 5, best: 7654 + n });
      }
      for (const id of Object.keys(data.adventures)) data.adventures[id][1] = { marker: id };
      localStorage.setItem(KEY, JSON.stringify(data));
      localStorage.setItem(BACKUP, JSON.stringify({ ...data, visited: ["cave"] }));
      return [localStorage.getItem(KEY), localStorage.getItem(BACKUP)];
    });
    await context.setOffline(true);
    for (const i of [0, 1]) {
      await featured.nth(i).click();
      await expect(page.locator(".ehy-return")).toBeVisible();
      if (i === 0) {
        await page.locator("#play").click();
      } else {
        await expect(page).toHaveTitle("Il tesoro di Billy l’Orbo");
        await page.locator("#new").click();
        await page.locator("#go").click();
      }
      await page.locator("#pause").click();
      await page.locator(".ehy-menu-return").click();
      await expect(featured).toHaveCount(2);
      await expect(page.locator(".stats")).toContainText("50/60");
      await expect(page.locator(".stats")).toContainText("10/12");
      expect(await page.evaluate(() => [
        localStorage.getItem("ehy-amico:progress"),
        localStorage.getItem("ehy-amico:progress:backup"),
      ])).toEqual(archive);
    }
    expect(errors).toEqual([]);
  });
}
