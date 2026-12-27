import { test, expect } from '@playwright/test'

test('CPU 场景载入、旋转复位、切换指令、连续观察分支', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  await page.goto('/#/lesson/8.2/t-8.2.2')
  await page.locator('[id="t-8.2.2"] a[href="#/cpu/jal"]').click()
  const screen = page.locator('.cpu-screen')
  await expect(screen).toHaveAttribute('data-mode', '3d')
  const board = screen.locator('canvas')
  const pc = screen.locator('[data-unit=pc]')
  const initial = (await pc.boundingBox())!
  const b = (await board.boundingBox())!
  await page.mouse.move(b.x + b.width * 0.5, b.y + b.height * 0.5)
  await page.mouse.down()
  await page.mouse.move(b.x + b.width * 0.65, b.y + b.height * 0.54, { steps: 6 })
  await page.mouse.up()
  await expect.poll(async () => Math.abs((await pc.boundingBox())!.x - initial.x)).toBeGreaterThan(6)
  await screen.getByText('复位视角').click()
  await expect.poll(async () => Math.abs((await pc.boundingBox())!.x - initial.x)).toBeLessThan(2)
  await page.keyboard.press('ArrowRight')
  await expect(page.locator('.cpu-count')).toContainText('第 2')
  await page.keyboard.press('ArrowLeft')
  await expect(page.locator('.cpu-count')).toContainText('第 1')
  await page.getByText('5 更新').click()
  await expect(page.locator('.cpu-flow')).toContainText('x1 ← 0x00001004')
  await expect(page.locator('.cpu-flow')).toContainText('0x1018')
  await page.locator('.cpu-picker button').filter({ hasText: '分支' }).click()
  await page.getByText('5 更新').click()
  await expect(page.locator('.cpu-flow')).toContainText('0x100C')
  await page.locator('.cpu-picker input').fill('0')
  await expect(page.locator('.cpu-flow')).toContainText('0x1004')
  await page.locator('.cpu-picker input').focus()
  await page.keyboard.press('ArrowLeft')
  await expect(page.locator('.cpu-picker input')).toHaveValue('-1')
  await expect(page.locator('.cpu-count')).toContainText('第 5')
  await expect(page.locator('.cpu-flow')).toContainText('0x100C')
  await pc.click()
  await expect(page.locator('.cpu-probe')).toContainText('程序计数器')
  await page.setViewportSize({ width: 390, height: 844 })
  await screen.getByText('切到平面').click()
  await expect(screen).toHaveAttribute('data-mode', 'flat')
  await expect.poll(async () => await pc.evaluate((e) => e.style.left)).toBe('12.5%')
  await page.locator('.cpu-picker button').filter({ hasText: '取数' }).click()
  await page.getByText('下一步', { exact: true }).click()
  await expect(page.locator('.cpu-count')).toContainText('第 2')
  await screen.getByText('转到 3D').click()
  await expect(board).toBeVisible()
  await page.getByText('自动播放').click()
  await expect(page.locator('.cpu-count')).toContainText('第 3')
  await page.getByText('暂停').click()
  await expect(page.locator('.cpu-flow')).toContainText('0x00001230')
  await page.locator('.cpu-probe a').click()
  await expect(page).toHaveURL(/lesson\/6\.1$/)
  expect(errors).toEqual([])
})

test('从讲义进入 3D，静止画布按当前执行步骤切换且可还原', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/#/lesson/3.3/show-3.3.2')
  await page.getByRole('navigation', { name: '主导航' }).getByText('3D CPU').click()
  await expect(page.locator('.cpu-screen')).toHaveAttribute('data-mode', '3d')
  // Keep the test independent of the active HTML labels over the WebGL pixels.
  await page.addStyleTag({ content: '.cpu-stage .unit-label{visibility:hidden!important}' })
  const canvas = page.locator('.cpu-stage canvas')
  const shot = async () => {
    await page.mouse.move(1, 1)
    await page.evaluate(
      () => new Promise<void>((done) => requestAnimationFrame(() => requestAnimationFrame(() => done()))),
    )
    return (await canvas.screenshot()).toString('base64')
  }
  // Decode the rendered image, excluding the toolbar focus outline at the
  // edge. A one-level RGB rounding difference isn't a circuit change.
  const changed = (a: string, b: string) =>
    page.evaluate(
      async ([a, b]) => {
        const pixels = async (source: string) => {
          const img = new Image()
          img.src = 'data:image/png;base64,' + source
          await img.decode()
          const area = new OffscreenCanvas(img.width, img.height)
          const ctx = area.getContext('2d')!
          ctx.drawImage(img, 0, 0)
          return ctx.getImageData(0, 8, img.width, img.height - 16).data
        }
        const [left, right] = await Promise.all([pixels(a), pixels(b)])
        if (left.length !== right.length) throw new Error('不同的画布尺寸')
        let changes = 0
        for (let k = 0; k < left.length; k += 4) {
          if (Math.max(...[0, 1, 2].map((d) => Math.abs(left[k + d] - right[k + d]))) > 5) changes++
        }
        return changes
      },
      [a, b],
    )
  const initial = await shot()
  await page.getByText('4 访存').click()
  const access = await shot()
  expect(await changed(access, initial)).toBeGreaterThan(1000)
  await page.getByText('切到平面').click()
  await expect(page.locator('.cpu-plan polyline[marker-end]')).toHaveCount(1)
  await page.getByText('转到 3D').click()
  expect(await changed(await shot(), access)).toBe(0)
  await page.getByText('1 取指').click()
  expect(await changed(await shot(), initial)).toBe(0)
})

test('WebGL2 不可用时仍能点选各部件并沿六条路径前进', async ({ page }) => {
  await page.addInitScript(() => {
    const get = HTMLCanvasElement.prototype.getContext
    Object.defineProperty(HTMLCanvasElement.prototype, 'getContext', {
      value: function (type: string, ...args: unknown[]) {
        return type === 'webgl2' ? null : Reflect.apply(get, this, [type, ...args])
      },
    })
  })
  await page.goto('/#/cpu')
  await expect(page.locator('.cpu-screen')).toHaveAttribute('data-mode', 'unavailable')
  for (const item of await page.locator('[data-unit]').all()) {
    await item.click()
    await expect(page.locator('.cpu-probe h3')).toContainText(await item.locator('b').innerText())
  }
  for (const btn of await page.locator('.cpu-picker button').all()) {
    await btn.click()
    for (const step of await page.locator('.cpu-steps [role=group] button').all()) {
      await step.click()
      await expect(page.locator('.cpu-plan polyline[marker-end]').first()).toBeAttached()
    }
  }
})
