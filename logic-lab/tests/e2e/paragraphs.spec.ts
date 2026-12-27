import { expect, test, type Locator } from '@playwright/test'
async function indent(target: Locator, ems: number) {
  const values = await target.evaluateAll((elements) =>
    elements.map((el) => {
      const css = getComputedStyle(el)
      return parseFloat(css.textIndent) / parseFloat(css.fontSize)
    }),
  )
  expect(values.length, target.toString()).toBeGreaterThan(0)
  for (const value of values) expect(value).toBeCloseTo(ems, 2)
}
for (const [width, height] of [
  [1440, 900],
  [390, 844],
]) {
  test(`${width} 像素下实测正文首行两字，续行回到左边界`, async ({ page }) => {
    await page.setViewportSize({ width, height })
    await page.goto('/#/lesson/8.5')
    const def = page.locator('#concept > p').first()
    await expect(def).toBeVisible()
    const lines = await def.evaluate(async (el) => {
      await document.fonts.ready
      const range = document.createRange()
      range.selectNodeContents(el)
      const left = el.getBoundingClientRect().left,
        em = parseFloat(getComputedStyle(el).fontSize)
      return Array.from(range.getClientRects(), (rect) => (rect.left - left) / em)
    })
    expect(lines.length).toBeGreaterThan(1)
    expect(lines[0]).toBeCloseTo(2, 2)
    expect(lines[1]).toBeCloseTo(0, 2)
    for (const selector of [
      '.opening > p',
      '#concept > .caution',
      '#proof > .statement',
      '#method .method-details p',
      '.lab > p',
      '#example > p',
      '.answer-strip',
      '.q-stem > div',
    ]) {
      await indent(page.locator(selector), 2)
    }
    for (const selector of [
      '.source-label',
      '.q-stem > span',
      '.steps li',
      'h2',
      '.options button',
      'pre code',
      'th',
    ]) {
      await indent(page.locator('main').locator(selector), 0)
    }
  })
}
test('题目、提示、解析与打印保持段落缩进，数学排版单独对齐', async ({ page }) => {
  await page.goto('/#/lesson/1.1')
  const question = page.locator('.exercise').first()
  await question.getByRole('button', { name: /查看提示/ }).click()
  await indent(question.locator('.hints p'), 2)
  await question.locator('.options button').first().click()
  await question.getByRole('button', { name: '提交答案' }).click()
  await indent(question.locator('.feedback p'), 2)
  await indent(page.locator('.article .katex'), 0)
  for (const path of ['papers/2021/4', 'homework/9/22']) {
    await page.goto('/#/' + path)
    await expect(page.locator('.prose > .answer-strip')).toBeVisible()
    await indent(page.locator('.prose > p:not(.small-print)'), 2)
    await page.emulateMedia({ media: 'print' })
    await indent(page.locator('.prose .answer-strip'), 2)
    await indent(page.locator('.prose .steps li'), 0)
    await page.emulateMedia({ media: 'screen' })
  }
  await page.goto('/#/mock')
  await page.locator('.mock-entry').first().getByText('开始答题').click()
  await expect(page.locator('.exercise')).toHaveCount(20)
  await indent(page.locator('.q-stem > div'), 2)
  await indent(page.locator('.q-stem > span'), 0)
})
