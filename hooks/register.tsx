import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'
import { GARDEN } from './scene.js'

// Shavon HQ Pink: a soft pink haze, rounded glassy cards, berry words, rose buttons.
// Dark mode is the same room at night: deep berry with pink light.
const { theme, problems } = makeColors({
  label: 'Shavon HQ Pink',
  roles: {
    accent: { seed: '#d4618f', fillShade: 600 },
    danger: '#b3261e',
    success: { seed: '#2e6b3f', fillShade: 650 },
    warning: '#8a5a00',
    pro: { seed: '#6d4f94', fillShade: 650 },
  },
  light: {
    gray: {
      anchors: {
        'surface-0': '#f5d9e3', // dusty pink
        'surface-1': '#f9e4ec', // blush
        'surface-2': '#fdf1f5', // pink-white card
        'surface-3': '#fdf1f5',
        'text-primary': '#4a2238', // deep berry
        'text-secondary': '#62344c',
        'text-muted': '#7a4762',
      },
    },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#2a1520',
        'surface-1': '#331a27',
        'surface-2': '#381d2b',
        'surface-3': '#381d2b',
        'text-primary': '#fdf1f5',
        'text-secondary': '#f0d6e0',
        'text-muted': '#d9b5c4',
      },
    },
    roles: {
      accent: { seed: '#d4618f', fillShade: 300 },
      danger: { seed: '#b3261e', fillShade: 300 },
      pro: { seed: '#6d4f94', fillShade: 300 },
      success: { seed: '#2e6b3f', fillShade: 300 },
    },
  },
})

// Fallback message colors where a style is not drawn.
const inputs = theme.inputs as Record<'light' | 'dark', Record<string, string>>
inputs.light['bg-user-message'] = '#f7c6d8'
inputs.light['text-user-message'] = '#4a2238'
inputs.dark['bg-user-message'] = '#5a2a42'
inputs.dark['text-user-message'] = '#fdf1f5'

const COLORS_ONLY: ThemeSetArgs = {
  colors: theme,
  backdrop: { scene: 'garden', glass: { blur: 24, opacity: 0.55 } },
}

const LOOK: ThemeSetArgs = {
  ...COLORS_ONLY,
  style: {
    Text: { fontSize: 15, lineHeight: 26 },
    Heading: { fontFamily: ['serif'], fontWeight: 'semibold', color: 'text-accent' },
    UserMessage: {
      backgroundColor: '#f8cfe0',
      fill: { gradient: { stops: ['#ffd6e6', '#f3cdea'], angle: 135 } },
      color: '#4a2238',
      radius: 22,
      paddingX: 18,
      paddingY: 14,
    },
    AssistantMessage: {
      backgroundColor: 'surface-2',
      color: 'text-primary',
      radius: 22,
      padding: 18,
      borderColor: 'border',
      borderWidth: 1,
      shadow: { y: 2, blur: 12, color: '#94315620' },
    },
    ToolUse: {
      backgroundColor: 'surface-1',
      color: 'text-primary',
      borderColor: 'border',
      borderWidth: 1,
      radius: 14,
      paddingX: 12,
      paddingY: 6,
    },
  },
}

export const register: Register = on => {
  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if (e.surface !== 'desktop' && e.surface !== 'mobile') {
      return next(e)
    }

    const { Svg } = $.ui.resolve(e)

    return <Svg source={GARDEN} alt="A dreamy pastel garden: roses, gerbera daisies and lilies in the corners, soft light rays, glowing orbs, drifting petals and a butterfly" isInteractive />
  })

  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }

    let set
    try {
      set = await $.theme.set(LOOK)
    } catch (error) {
      // An older app that doesn't take `style` still gets the colors.
      $.ui.log(String(error))
      set = await $.theme.set(COLORS_ONLY)
    }

    if (!set.isDrawn) {
      $.ui.status(set.reason)
    }

    return next(e)
  })
}
