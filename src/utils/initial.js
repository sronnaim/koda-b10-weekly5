export function getInitial(fullName) {
  return fullName.split(' ').length > 1 ? fullName.split(' ').splice(0, 2).reduce((prev, c) => `${prev}${c[0]}`, '') : fullName[0]
}