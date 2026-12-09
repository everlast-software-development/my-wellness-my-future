// media-query conditions shared by every module (and the hero, which must
// not load GSAP just for these: hence their own tiny file)
export const MQ = {
  desktop: '(min-width: 900px) and (prefers-reduced-motion: no-preference)',
  mobile: '(max-width: 899px) and (prefers-reduced-motion: no-preference)',
}
