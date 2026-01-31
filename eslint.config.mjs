import nextConfig from 'eslint-config-next'

const config = [
  ...nextConfig,
  {
    ignores: ['node_modules/**', '.next/**', 'out/**'],
  },
  {
    files: ['components/landing/snap-card.tsx'],
    rules: {
      '@next/next/no-img-element': 'off',
    },
  },
]

export default config
