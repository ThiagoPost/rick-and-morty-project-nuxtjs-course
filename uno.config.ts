import type { Theme } from 'unocss/preset-uno'

import {
  defineConfig,
  presetAttributify,
  presetIcons,
  presetTypography,
  presetWebFonts,
  presetWind3,
  transformerDirectives,
  transformerVariantGroup,
} from 'unocss'

import presetTheme from 'unocss-preset-theme'

export default defineConfig({
  theme: {
    breakpoints: {
      sm: '576px',
      md: '768px',
      lg: '992px',
      xl: '1200px',
      xxl: '1540px',
    },
  },
  presets: [
    presetWind3(),
    presetAttributify(),
    presetIcons(),
    presetTypography(),
    presetWebFonts(),
    presetTheme<Theme>({
      theme: {
        light: {
          colors: {
            primary: '#000000',
            primaryLight: '#ffffff',
            primaryDark: '#111827',
            secondary: '#ffffff',
            site: '#001BF1',
            siteLight: '#001BF1',
            univates: '#07488c',
            highlight: '#44b6fd',
            contrast: '#dcdcdc',
            contrastLight: '#dcdcdc',
            neutral400: '#333333',
            neutral100: '#f2f0f0',
            neutral200: '#eaeaea',
            neutral300: '#272727',
            muted: '#868686',
            mutedLight: '#868686',
            base: '#f2f0f0',
            baseLight: '#f2f0f0',
            backgroundDark: '#000000',
            hover: '#001bf1',
            link: '#0092e7',
            facebook: '#1877f2',
            instagram: '#e4405f',
            twitter: '#1da1f2',
            linkedin: '#0a66c2',
            youtube: '#cd201f',
            telegram: '#1899d7',
            whatsapp: '#25d366',
            // cores invariaveis
            primaryOnLight: '#000000',
            primaryLightOnLight: '#ffffff',
            siteOnLight: '#001BF1',
            contrastOnLight: '#dcdcdc',
            secondaryOnLight: '#ffffff',
            highlightOnLight: '#44b6fd',
          },
        },
        contraste: {
          colors: {
            primary: '#ffffff',
            primaryDark: '#ffffff',
            secondary: '#000000',
            site: '#ffffff',
            univates: '#ffffff',
            highlight: '#ffffff',
            contrast: '#000000',
            contrastLight: '#ffffff',
            neutral200: '#242424',
            mutedLight: '#ffffff',
            base: '#000000',
            hover: '#5e5e5e',
            // cores invariaveis
            primaryOnLight: '#000000',
            primaryLightOnLight: '#ffffff',
            siteOnLight: '#001BF1',
            contrastOnLight: '#dcdcdc',
            secondaryOnLight: '#ffffff',
            highlightOnLight: '#44b6fd',
          },
        },
      },
      selectors: {
        contraste: 'body.alto-contraste',
      },
    }) as any,
  ],
  shortcuts: {
    'gradiente-pagina': 'bg-[linear-gradient(130deg,#0D21EC,#0413A1)]',
  },
  transformers: [
    transformerDirectives(),
    transformerVariantGroup(),
  ],
})
