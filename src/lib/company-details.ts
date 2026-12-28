export const COMPANY_ADDRESS_LINES = [
  "WeWork Prestige Atlanta, 80 Feet Rd",
  "Koramangala",
  "Bengaluru, Karnataka, IN 560034",
] as const

export const COMPANY_ADDRESS = COMPANY_ADDRESS_LINES.join(", ")

export const companyDetails = [
  { label: "Legal name", value: "Tiles Privacy Technologies Pvt. Ltd." },
  { label: "Date of incorporation", value: "18 August 2026" },
  { label: "Address", value: COMPANY_ADDRESS },
  { label: "Phone", value: [{ text: "+91 7338014129", href: "tel:+917338014129" }] },
  {
    label: "Email",
    value: [
      { text: "hello@tiles.run", href: "mailto:hello@tiles.run" },
      { text: "legal@tiles.run", href: "mailto:legal@tiles.run" },
    ],
  },
  { label: "GSTIN", value: "29AANCT5152A1ZB" },
  { label: "PAN", value: "AANCT5152A" },
  { label: "CIN", value: "U58200KA2026PTC226312" },
  { label: "TAN", value: "BLRT28790G" },
  { label: "IEC", value: "AANCT5152A" },
  { label: "D-U-N-S Number", value: "312269094" },
]
