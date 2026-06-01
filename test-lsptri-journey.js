import { browser } from "k6/browser";
import { check } from "k6";
import { htmlReport } from "https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js";

export const options = {
  scenarios: {
    ui_journey: {
      executor: "shared-iterations",
      options: {
        browser: {
          type: "chromium",
        },
      },
    },
  },
};

export default async function () {
  const page = await browser.newPage();

  try {
    // Halaman Beranda
    await page.goto("https://lsptri.id/");
    await page.waitForLoadState("networkidle");

    check(page, {
      "Halaman Beranda Publik termuat": await page
        .locator(".section-text")
        .first()
        .isVisible(),
    });

    // Navigasi ke Halaman Skema
    await page.goto("https://lsptri.id/skema");
    await page.waitForLoadState("networkidle");

    check(page, {
      "Halaman Daftar Skema termuat": await page
        .locator(".col-12")
        .first()
        .isVisible(),
    });

    check(page, {
      "Halaman Daftar Skema termuat": await page
        .locator(".col-12")
        .first()
        .isVisible(),
    });

    // Detail Skema
    await page.locator(".skema-card__button").first().click();
    await page.waitForLoadState("networkidle");

    check(page, {
      "Halaman Detail Skema termuat": await page
        .locator(".px-5")
        .first()
        .isVisible(),
    });

    await page.screenshot({ path: "lsptri-journey.png" });
  } finally {
    await page.close();
  }
}

export function handleSummary(data) {
  return {
    "summary-lsptri-journey.html": htmlReport(data),
  };
}
