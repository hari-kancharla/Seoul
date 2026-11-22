const bridge = (call, args = {}) => window.webkit.messageHandlers.seoul.postMessage({ call, args })

const since = (start) => Math.round(performance.now() - start)

const plural = (count, word) => `${count} ${word}${count === 1 ? '' : 's'}`

const sentences = {
  'not installed': (name) => `${name} is not installed.`,
  'not open': (name) => `${name} is not open.`,
  'not asked': (name) => `${name} has not been allowed yet. Choose List tabs to be asked.`,
  refused: (name) =>
    `${name} tabs are not allowed. Turn on ${name} for Seoul Spike in System Settings, Privacy and Security, Automation.`,
  'not right now': (name) => `${name} tabs are not allowed right now. Try again later.`,
  error: (name) => `${name} tabs could not be read.`,
}

async function checkPage() {
  const response = await fetch('hello.json')
  const body = await response.json()
  return {
    href: location.href,
    protocol: location.protocol,
    subresource: body.served,
    tokens: getComputedStyle(document.documentElement).getPropertyValue('--ground').trim(),
  }
}

async function checkBridge() {
  const start = performance.now()
  const reply = await bridge('ping', { from: 'page' })
  return { ...reply, ms: since(start) }
}

async function checkTabs(ask) {
  const start = performance.now()
  const browsers = await bridge('tabs.list', { ask })
  return { browsers, ms: since(start) }
}

function renderPage(page) {
  document.getElementById('page-result').textContent =
    `Served from ${page.href} by the scheme handler. A second file loaded through it too.`
}

function renderBridge(reply) {
  document.getElementById('bridge-result').textContent =
    `Replied ${reply.reply} in ${reply.ms} ms from macOS ${reply.os}.`
}

function renderTabs(result) {
  const list = document.getElementById('tabs-list')
  list.replaceChildren()
  const total = result.browsers.reduce((sum, b) => sum + (b.tabs ? b.tabs.length : 0), 0)
  document.getElementById('tabs-result').textContent = `${plural(total, 'tab')} in ${result.ms} ms.`

  for (const browser of result.browsers) {
    const block = document.createElement('div')
    block.className = 'browser'
    const heading = document.createElement('h2')
    heading.textContent = browser.tabs ? `${browser.browser}, ${plural(browser.tabs.length, 'tab')}` : browser.browser
    block.append(heading)
    if (!browser.tabs) {
      const line = document.createElement('p')
      line.className = 'meta'
      line.textContent = (sentences[browser.state] || sentences.error)(browser.browser)
      block.append(line)
    }
    for (const tab of browser.tabs || []) {
      const card = document.createElement('div')
      card.className = 'card'
      const title = document.createElement('div')
      title.className = 'title'
      title.textContent = tab.title || tab.url
      const url = document.createElement('div')
      url.className = 'url'
      url.textContent = tab.url
      card.append(title, url)
      block.append(card)
    }
    list.append(block)
  }
}

async function runAll(ask) {
  const page = await checkPage()
  renderPage(page)
  const reply = await checkBridge()
  renderBridge(reply)
  const tabs = await checkTabs(ask)
  renderTabs(tabs)
  return JSON.stringify({ page, bridge: reply, tabs }, null, 2)
}

function applyTheme() {
  const dark = window.matchMedia('(prefers-color-scheme: dark)')
  const set = () => {
    document.documentElement.dataset.theme = dark.matches ? 'dark' : 'light'
  }
  set()
  dark.addEventListener('change', set)
}

applyTheme()
checkPage().then(renderPage)
checkBridge().then(renderBridge)
document.getElementById('list-tabs').addEventListener('click', async () => {
  document.getElementById('tabs-result').textContent = 'Reading tabs'
  renderTabs(await checkTabs(true))
})

window.spike = { runAll }
