// Small helpers shared by several components.

export const formatPeso = (amount) =>
  '₱' + amount.toLocaleString('en-PH', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

// Builds the URL of an image in /public/images. BASE_URL keeps the path
// correct whether the site is served from "/" or from a GitHub Pages sub-folder.
export const img = (file) => `${import.meta.env.BASE_URL}images/${file}`
