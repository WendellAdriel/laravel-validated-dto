import { defineConfig } from 'vitepress'

const configuredBase = process.env.VITEPRESS_BASE ?? '/'
const base = configuredBase.endsWith('/') ? configuredBase : `${configuredBase}/`

export default defineConfig({
  title: 'Validated DTO for Laravel PHP',
  description: 'Data Transfer Objects with validation for Laravel applications',
  base,
  head: [
    ['link', { rel: 'icon', href: `${base}favicon.ico`, sizes: '48x48' }],
    ['link', { rel: 'icon', type: 'image/png', href: `${base}favicon-32x32.png`, sizes: '32x32' }],
    ['link', { rel: 'apple-touch-icon', href: `${base}apple-touch-icon.png` }],
    ['meta', { name: 'theme-color', content: '#14213d' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    ['link', { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;700;800&family=Fira+Code:wght@400;500;600&display=swap' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:title', content: 'Validated DTO for Laravel PHP' }],
    ['meta', { property: 'og:description', content: 'Data Transfer Objects with validation for Laravel applications' }],
    ['meta', { property: 'og:image', content: 'https://laravel-validated-dto.wendelladriel.com/laravel-validated-dto-banner.png' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:title', content: 'Validated DTO for Laravel PHP' }],
    ['meta', { name: 'twitter:description', content: 'Data Transfer Objects with validation for Laravel applications' }],
    ['meta', { name: 'twitter:image', content: 'https://laravel-validated-dto.wendelladriel.com/laravel-validated-dto-banner.png' }],
  ],
  markdown: {
    theme: {
      light: 'one-light',
      dark: 'night-owl',
    },
  },
  themeConfig: {
    logo: '/icon.png',
    nav: [
      { text: 'Guide', link: '/getting-started/installation' },
      { text: 'Validation Rules', link: '/basics/defining-validation-rules' },
      { text: 'Casting', link: '/type-casting/introduction' },
    ],
    sidebar: [
      { text: 'Overview', link: '/overview' },
      {
        text: 'Getting Started',
        items: [
          { text: 'Installation', link: '/getting-started/installation' },
          { text: 'Configuration', link: '/getting-started/configuration' },
          { text: 'Upgrade Guide', link: '/getting-started/upgrade-guide' },
          { text: 'Changelog', link: '/getting-started/changelog' },
        ],
      },
      {
        text: 'The Basics',
        items: [
          { text: 'Generating DTOs', link: '/basics/generating-dtos' },
          { text: 'Defining DTO Properties', link: '/basics/defining-dto-properties' },
          { text: 'Defining Validation Rules', link: '/basics/defining-validation-rules' },
          { text: 'Creating DTO Instances', link: '/basics/creating-dto-instances' },
          { text: 'Accessing DTO Data', link: '/basics/accessing-dto-data' },
          { text: 'Defining Default Values', link: '/basics/defining-default-values' },
          { text: 'Transforming DTO Data', link: '/basics/transforming-dto-data' },
          { text: 'Mapping DTO Properties', link: '/basics/mapping-dto-properties' },
          { text: 'Simple DTOs', link: '/basics/simple-dtos' },
          { text: 'Resource DTOs', link: '/basics/resource-dtos' },
          { text: 'Wireable DTOs', link: '/basics/wireable-dtos' },
          { text: 'Lazy Validation', link: '/basics/lazy-validation' },
          { text: 'Generating TypeScript Definitions', link: '/basics/generating-typescript-definitions' },
        ],
      },
      {
        text: 'Customize',
        items: [
          { text: 'Custom Error Messages and Attributes', link: '/customize/custom-error-messages-and-attributes' },
          { text: 'Custom Exceptions', link: '/customize/custom-exceptions' },
        ],
      },
      {
        text: 'Type Casting',
        items: [
          { text: 'Introduction', link: '/type-casting/introduction' },
          { text: 'Available Types', link: '/type-casting/available-types' },
          { text: 'Create Your Own Type Cast', link: '/type-casting/create-your-own-type-cast' },
          { text: 'Casting Eloquent Model Properties to DTOs', link: '/type-casting/casting-eloquent-model-properties-to-dtos' },
        ],
      },
    ],
    search: {
      provider: 'local',
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/wendelladriel/laravel-validated-dto' },
    ],
    editLink: {
      pattern: 'https://github.com/wendelladriel/laravel-validated-dto/edit/main/docs/:path',
      text: 'Edit this page on GitHub',
    },
  },
})
