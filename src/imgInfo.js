/**
 * GERADO: largura, altura e prévia borrada (20px, WebP, ~300 bytes) de cada foto
 * de public/. Largura e altura reservam o espaço antes da foto chegar (sem
 * pulo de layout); a prévia aparece na hora, no lugar da caixa preta.
 * Foto nova em public/prova ou public/marca: gere a entrada com dwebp + sips -Z 20 + cwebp.
 */
export const IMG_INFO = {
 "/marca/gl-tela.webp": {
  "w": 900,
  "h": 510,
  "lqip": "data:image/webp;base64,UklGRkIAAABXRUJQVlA4IDYAAAAwAwCdASoUAAsAPwFqrE6rJiQpsAgBYCAJaQAAQysvJAgAAP7w33ZRBee1LCEM2t2C6a8AAAA="
 },
 "/prova/aluna-cortina.webp": {
  "w": 1000,
  "h": 973,
  "lqip": "data:image/webp;base64,UklGRqwAAABXRUJQVlA4IKAAAACwBACdASoUABMAPwFws1GrJiSiqAqpYCAJZACdAAyxtoBQl6SWNKtyiIdMoOSAAP63+ZOTj+HQLOs3r7CdIdUATtmWMyY2Vt35+92Mo5THqjt1WNhLWNVQ/2E2GRkP/oyv2rrrLb8Dfx+RVtmB09Bu5UdFfAbh99edKE0s64fH0zILe/vWR/gMGMgaxEh+r5gwqsULNTBYwbelj/5KYAAA"
 },
 "/prova/aluna-costas.webp": {
  "w": 1000,
  "h": 840,
  "lqip": "data:image/webp;base64,UklGRnYAAABXRUJQVlA4IGoAAADwAwCdASoUABAAPwFqrE6rJiQiMAgBYCAJQBYdgw23/enQxQbOZB5gAP6ZP/sGPPOapMFC7SnazmtPsgAumQuzQIOC9FC2yCUWswirAzV7wsyZMkWh0axSSdKoMTRCWuHaWhPSUZfmdoAA"
 },
 "/prova/aluna-frente.webp": {
  "w": 1000,
  "h": 840,
  "lqip": "data:image/webp;base64,UklGRnQAAABXRUJQVlA4IGgAAACQAwCdASoUABAAPwForE6rJiQiMAgBYCAJYwCsABPQQF0DL8gAAPkHZzBI+FfT9LvnDS7SC2dB5QVaidJy1nFUw8zCNzvPPKmB7dSjM2gEkuaxfEewn5xHGqz8KIcRYmN/Hic3QSQIAA=="
 },
 "/prova/aluna-lado.webp": {
  "w": 1000,
  "h": 900,
  "lqip": "data:image/webp;base64,UklGRqAAAABXRUJQVlA4IJQAAAAQBQCdASoUABIAPwF2s1OrJySiqAgBYCAJYwCdMtzO2AQm2a160Vde410nQgjtbdYAAPz9C+R8xkg6CTmOpfhHE9RIzSTk1GAAbUph0dbVj6VNlywnUeYpOEx10AV95KqgCm+Nna8J7b80anaW77EDXNTF8vQ9G4lTIaNuKok7SfoSsEdaRUxwcQo3SG9g2H7P1+AA"
 },
 "/prova/aluna-lateral.webp": {
  "w": 1000,
  "h": 1000,
  "lqip": "data:image/webp;base64,UklGRqIAAABXRUJQVlA4IJYAAADQBACdASoUABQAPwFurlArJiQiqA1RYCAJQBlAO4ALXARN4blDy+p7prN3mk5KAAD+2Av3w5p0tEjEm7/DDWRzzqUsV/t+1rdu7XFqGdzbNU1fc5ybZCje2suCD6GXSb0JnGYpzpNzdRcBKHuBfBaeQLDR3O/aZUsyymhByl29iwdmn30g4tdONHyY2mJ3E30iPgAAAAA="
 },
 "/prova/gl-frente.webp": {
  "w": 1100,
  "h": 1217,
  "lqip": "data:image/webp;base64,UklGRo4AAABXRUJQVlA4IIIAAADwBACdASoSABQAPwFssE+rJiSiKA1RYCAJQBnLBLgwjyBoKazzIvGgTCxKDVT22IAA/rzbOR8noVNt6/D7Xwxdlmv8B+EghWv6CJ0cmINEa3NST2XfG/8quGRlTcoFMeN+3A/FpV8q558mpqXht/i+aNo7U0RARXE4L84hfTxSoWAA"
 },
 "/prova/gl-notebook.webp": {
  "w": 1100,
  "h": 1375,
  "lqip": "data:image/webp;base64,UklGRnIAAABXRUJQVlA4IGYAAACwAwCdASoQABQAPwFqrU8rJiQiMAgBYCAJZwAANmMVxmcrcijj2ADiKudBrSiwBrHsA101MYiiKxpfsgJILPCL3myHw4LSfAAwvx8pDORxdCDY5hOPSfOpumr4LX3YMlDIJ9MwIAA="
 },
 "/prova/gl-palestra.webp": {
  "w": 1100,
  "h": 1650,
  "lqip": "data:image/webp;base64,UklGRqAAAABXRUJQVlA4IJQAAAAQBACdASoNABQAPwFqrE6rJiQiMAgBYCAJZgCdIKnCdCpKmsuu6tsZsAD+7I0w6CWylV0b/J2XAuo4Dw+bCQrIGUBE6pgejIFm4GPbNVis3HAzAEs9+INGCHpq6L9rxASIOY/RJOMTZm3dp11pxGWtS+xtLY7I0+OUUbRg1xZ05UZ/YufKg5Qwu0ksd/2hd2DFGy4A"
 },
 "/prova/gl-retrato.webp": {
  "w": 920,
  "h": 1150,
  "lqip": "data:image/webp;base64,UklGRqQAAABXRUJQVlA4IJgAAABQBACdASoQABQAPwFqrE6rJiQiMAgBYCAJaACdAYxO5pmODQQdiNdKy64AAP7vDy9/zeH2ZYNqUkdvD9pBCF4Dp2Uy6Q3cIemV5sYh/92hm/B3Uoom+BC8y6kLZtWT17s7iZOusQOsKBpi+u9MPC0N/4fTdNfO8mor8lbb2nom9in3erJkyj4PYzh16Jae4o476ysNLhMAAA=="
 },
 "/prova/maria-eduarda-lateral.webp": {
  "w": 1000,
  "h": 746,
  "lqip": "data:image/webp;base64,UklGRoIAAABXRUJQVlA4IHYAAACwAwCdASoUAA8APwFqrE8rJaQiMAgBYCAJZACdABEsPTHfWSUhUADfy7I8VrDVRCSaE2BOCenogMzFT2nd0AgMg7n3hgtfaRrl10pj3Gnr9Jt2ovcmI6gNRhtaND9xCXY34wK8N6RjL+s4aqXIThwOI70rwAAA"
 },
 "/prova/maria-eduarda-piscina.webp": {
  "w": 1000,
  "h": 725,
  "lqip": "data:image/webp;base64,UklGRoYAAABXRUJQVlA4IHoAAACQBACdASoUAA4APwFqrE6rJiQiMAgBYCAJbACdMoHaAXqSBMj/yWQ1/SsfDgAA9lUI4t2pK8gUgLoJIQ2BAlmTdaDjhanJcwhjzx9lCwoc2b5BnXphpNTMK83NpDLeqSY13vR0asznIo9QDZ+LWOwPlgvLGaEB1wMAAA=="
 },
 "/prova/nutri-rogerio.webp": {
  "w": 480,
  "h": 480,
  "lqip": "data:image/webp;base64,UklGRl4AAABXRUJQVlA4IFIAAADQAwCdASoUABQAPwFysFKrJqSiqAqpYCAJZwDOdBEJww/a/NaxFbAA/uvstNqG8riyp0EvP+V2VWRG/V0dU06j95jvRwQjo4w/Ve7cWmB7aAAA"
 }
};
