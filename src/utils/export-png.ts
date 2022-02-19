import { render, initWasm } from "@resvg/resvg-wasm"

let initted = false

async function setup() {
  if (initted) return
  await initWasm(fetch("/index_bg.wasm"))
  initted = true
}

async function exportPng() {
  await setup()
  const svg2 = document.querySelector("svg").outerHTML
  const svg = svg2.replace(/href="/g, 'href="https://sol.charactercreator.org')
  console.log(svg)
  const png = render(svg) // PNG data, Uint8Array
  console.log("PNG", png.length, typeof png)
  console.log(png)
  const svgUrl = URL.createObjectURL(new Blob([png], { type: "image/png" }))
  console.log("SVGURL", svgUrl)
  document.getElementById("output").src = svgUrl
}

export default exportPng
