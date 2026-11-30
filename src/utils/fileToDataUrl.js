// Credits to slugbyte https://gist.github.com/slugbyte/06fb8c74c43523b7ae6ceb2a70d934a9

export function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result)
    reader.onerror = () => reject(reader.error)
    reader.readAsDataURL(file)
  })
}