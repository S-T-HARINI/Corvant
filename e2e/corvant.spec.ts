import { test, expect } from "@playwright/test";

const CORE_ROUTES = [
  { path: "/", heading: "CORVANT" },
  { path: "/atlas", heading: "Layer Explorer" },
  { path: "/systems", heading: "Anatomical Systems" },
  { path: "/specimens", heading: "Anatomical Specimens" },
  { path: "/specimens/femur", heading: "Femur" },
  { path: "/microscopic", heading: "Microscopic Explorer" },
  { path: "/labs/physiology", heading: "Physiology Laboratory" },
  { path: "/labs/biomechanics", heading: "Biomechanics Laboratory" },
  { path: "/imaging", heading: "Medical Imaging Studio" },
  { path: "/catalogue", heading: "Anatomical Catalogue" },
  { path: "/search", heading: "Search CORVANT" },
  { path: "/learn", heading: "Anatomy Learning Center" },
  { path: "/about", heading: "CORVANT — THE HUMAN ATLAS" },
];

for (const route of CORE_ROUTES) {
  test(`renders route ${route.path}`, async ({ page }) => {
    await page.goto(route.path);
    await expect(page.getByText(route.heading).first()).toBeVisible();
  });
}

test("search resolves thigh bone synonym to Femur", async ({ page }) => {
  await page.goto("/search");
  await page.getByPlaceholder(/Search anatomical terms/i).fill("thigh bone");
  await expect(page.getByRole("link", { name: /Femur/i }).first()).toBeVisible();
});

test("learning center quiz interactive flow", async ({ page }) => {
  await page.goto("/learn");
  await expect(page.getByText(/Question 1 of/)).toBeVisible();
  await page.getByRole("button", { name: "Greater trochanter" }).click();
  await expect(page.getByText("Correct!")).toBeVisible();
});
