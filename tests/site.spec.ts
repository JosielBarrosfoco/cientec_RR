import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  // O mapa é um serviço externo; o teste cobre apenas o site.
  await page.route(/google\.com/, (route) => route.abort());
});

test("o HTML chega com conteúdo e metadados, sem JavaScript", async ({ request }) => {
  const html = await (await request.get("/")).text();
  expect(html).toMatch(/<h1[^>]*>Inovação, empreendedorismo e tecnologia em Roraima<\/h1>/);
  for (const text of ["Assistência Técnica Rural", "NASA Space Apps Challenge", "Kátia Lopes", "58.420.002/0001-10"]) {
    expect(html).toContain(text);
  }
  expect(html).toContain('<link rel="canonical" href="https://cientecrr.com.br/" />');
  expect(html.match(/<h1/g)).toHaveLength(1);

  const jsonLd = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)![1];
  const [organization] = JSON.parse(jsonLd)["@graph"];
  expect(organization.taxID).toBe("58.420.002/0001-10");
});

test("robots, sitemap, imagem social e 404 respondem corretamente", async ({ request }) => {
  expect(await (await request.get("/robots.txt")).text()).toContain("Sitemap: https://cientecrr.com.br/sitemap.xml");
  expect(await (await request.get("/sitemap.xml")).text()).toContain("<loc>https://cientecrr.com.br/</loc>");
  expect((await request.get("/images/og-cientec-rr.jpg")).status()).toBe(200);
  expect((await request.get("/pagina-que-nao-existe")).status()).toBe(404);
});

test("os cabeçalhos de segurança estão ativos", async ({ request }) => {
  const headers = (await request.get("/")).headers();
  const csp = headers["content-security-policy"];
  for (const rule of ["script-src 'self'", "object-src 'none'", "frame-ancestors 'none'", "base-uri 'none'"]) {
    expect(csp).toContain(rule);
  }
  expect(csp).not.toContain("unsafe-eval");
  expect(csp).not.toMatch(/script-src[^;]*unsafe-inline/);
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["x-frame-options"]).toBe("DENY");
  expect(await (await request.get("/.well-known/security.txt")).text()).toContain("Contact: mailto:");
});

test("a política de segurança bloqueia scripts injetados", async ({ page }) => {
  await page.goto("/");
  const ran = await page.evaluate(async () => {
    const script = document.createElement("script");
    script.textContent = "window.__injetado = true";
    document.body.append(script);
    document.body.insertAdjacentHTML("beforeend", '<img src="data:," onerror="window.__injetado = true">');
    await new Promise((resolve) => setTimeout(resolve, 300));
    return "__injetado" in window;
  });
  expect(ran).toBe(false);
});

test("a página carrega sem erros, sem rolagem lateral e com todas as imagens", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error" && !message.text().includes("ERR_FAILED")) errors.push(message.text());
  });
  await page.goto("/");
  await page.getByRole("button", { name: /Ver todos os 14/ }).click();
  for (const image of await page.locator("img:visible").all()) {
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
  }
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 800 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth), `${width}px`).toBeLessThanOrEqual(0);
  }
  expect(errors).toEqual([]);
});

test("as âncoras do menu levam às seções", async ({ page, isMobile }) => {
  await page.goto("/");
  const targets = await page.locator('a[href^="#"]').evaluateAll((links) => links.map((a) => a.getAttribute("href")!));
  for (const id of new Set(targets)) await expect(page.locator(id)).toHaveCount(1);

  if (isMobile) await page.getByRole("button", { name: "Abrir menu" }).click();
  await page.getByRole("banner").getByRole("link", { name: "Diretoria" }).click();
  await expect(page.getByRole("heading", { name: "Nossa diretoria" })).toBeInViewport();
  if (isMobile) await expect(page.getByRole("button", { name: "Abrir menu" })).toBeVisible();
});

test("o menu do celular fecha com Esc e devolve o foco", async ({ page, isMobile }) => {
  test.skip(!isMobile);
  await page.goto("/");
  await page.getByRole("button", { name: "Abrir menu" }).click();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: "Abrir menu" })).toBeFocused();
});

test("a seção de parceiros mostra os três logotipos", async ({ page }) => {
  await page.goto("/");
  const section = page.locator("#parceiros");
  await expect(section.getByRole("heading", { name: /Parceiros e instituições/ })).toBeVisible();
  for (const name of [/ABDI/, /Ministério do Desenvolvimento/, /Sebrae/]) {
    await expect(section.getByRole("img", { name })).toBeVisible();
  }
});

test("premiações e notícias aparecem com os links corretos", async ({ page }) => {
  await page.goto("/");
  const section = page.locator("#premiacoes");
  await expect(section.getByRole("heading", { name: /Comercial 360 é premiado/ })).toBeVisible();
  await expect(section.locator("li img")).toHaveCount(3);
  for (const [name, host] of [[/Folha BV/, "folhabv.com.br"], [/MDIC premia projetos/, "gov.br/mdic"], [/ABDI e MDIC premiam/, "abdi.com.br"]] as const) {
    await expect(section.getByRole("link", { name })).toHaveAttribute("href", new RegExp(`^https://www\\.${host.replaceAll(".", "\\.")}`));
  }
});

test("a seção de futuro mostra o mapa e as quatro frentes, com ou sem animação", async ({ page }) => {
  for (const reducedMotion of ["no-preference", "reduce"] as const) {
    await page.emulateMedia({ reducedMotion });
    await page.goto("/");
    const section = page.locator("#futuro");
    await section.scrollIntoViewIfNeeded();
    await expect(section.getByRole("img", { name: /Mapa de Roraima/ })).toBeVisible();
    await expect(section.getByRole("listitem")).toHaveCount(4);
  }
});

test("o portfólio filtra, expande e abre a fotografia", async ({ page }) => {
  await page.goto("/");
  const items = page.locator("#resultados li:visible");
  await expect(items).toHaveCount(6);
  await page.getByRole("button", { name: "Capacitação" }).click();
  await expect(items).toHaveCount(3);
  await page.getByRole("button", { name: "Todos", exact: true }).click();
  await page.getByRole("button", { name: /Ver todos os 14/ }).click();
  await expect(items).toHaveCount(14);

  const link = page.getByRole("link", { name: /Seminário MINERARR/ });
  await link.click();
  await expect(page.getByRole("dialog", { name: "Seminário MINERARR" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();
  await expect(link).toBeFocused();
});

test("o formulário monta o e-mail com os dados preenchidos", async ({ page }) => {
  await page.goto("/");
  // Troca o destino por um registro: evita abrir o aplicativo de e-mail no teste.
  const mailto = new Promise<string>((resolve) => {
    page.on("request", (request) => request.url().startsWith("mailto:") && resolve(request.url()));
  });
  await page.getByLabel("Nome completo").fill("Maria Teste");
  await page.getByLabel("E-mail").fill("maria@example.com");
  await page.getByLabel("Mensagem").fill("Quero saber sobre ATER & cursos");
  await page.getByRole("button", { name: "Continuar no e-mail" }).click();
  const url = decodeURIComponent(await mailto);
  expect(url).toContain("mailto:cientecrr@gmail.com");
  expect(url).toContain("Nome: Maria Teste");
  expect(url).toContain("Quero saber sobre ATER & cursos");
});

test("acessibilidade: sem violações WCAG A/AA", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /Ver todos os 14/ }).click();
  await page.waitForTimeout(1200);
  const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).exclude("iframe").analyze();
  expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(" | ")}`)).toEqual([]);
});
