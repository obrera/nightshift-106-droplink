const port = Number(process.env.PORT ?? 3000)
const dist = `${import.meta.dir}/dist`

Bun.serve({
  async fetch(request) {
    const url = new URL(request.url)
    const pathname = url.pathname === '/' ? '/index.html' : url.pathname
    const file = Bun.file(`${dist}${pathname}`)

    if (await file.exists()) {
      return new Response(file)
    }

    return new Response(Bun.file(`${dist}/index.html`))
  },
  port,
})

console.log(`DropLink serving on ${port}`)
