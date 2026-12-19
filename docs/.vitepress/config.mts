import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "Evolinox",
  description: "My Website about me",
  lang: 'en-US',
  appearance: 'force-dark',
  themeConfig: {
    search: {
      provider: 'local'
    },
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Projects', link: '/projects/', activeMatch: '/projects/' },
      { text: 'Modding', link: '/modding/', activeMatch: '/modding/' }
    ],

    logo: 'https://avatars.githubusercontent.com/u/72224389?v=4',

    sidebar: [
      {
        items: [
          {
            text: 'Projects',
            link: '/projects/',
            collapsed: false,
            items: [
              { text: 'Railtrack', link: '/projects/railtrack'},
              { text: 'Rails', link: '/projects/rails' },
              { text: 'Pixels', link: '/projects/pixels' },
              { text: 'Signal', link: '/projects/signal' },
            ]
          },
          {
            text: 'Modding',
            link: '/modding/',
            collapsed: false,
            items: [
              {
                text: 'Train Sim World',
                collapsed: false,
                items: [
                  { text: 'Neckartal Timetable', link: '/modding/tsw/neckartalbahn'},
                  { text: 'BR 193 BOXX', link: '/modding/tsw/vectron_boxx'},
                  { text: 'BR 193 Camera', link: '/modding/tsw/vectron_camera'}
                ]
              },
              {
                text: 'SimRail',
                collapsed: true,
                items: [
                  { text: 'Zmigrod Testcenter Scenarios', link: '/modding/simrail/zmigrod_scenarios'},
                ]
              }
            ]
          }
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/Evolinox' },
      { icon: 'youtube', link: 'https://www.youtube.com/@Evolinox' },
      { icon: 'instagram', link: 'https://www.instagram.com/pascal.72e' }
    ],

    footer: {
      copyright: 'Copyright © 2024-2026, <a href="https://github.com/Evolinox">Evolinox</a>'
    },
  },

  head: [
    [
      'link',
      {
        rel: 'icon',
        type: 'image/svg+xml',
        href: '/favicon.svg'
      }
    ],
    [
      'link',
      {
        rel: 'icon',
        href: '/favicon.ico'
      }
    ],
    [
      'link',
      {
        rel: 'icon',
        type: 'image/png',
        sizes: '32x32',
        href: '/favicon.png'
      }
    ],
    [
      'link',
      {
        rel: 'apple-touch-icon',
        sizes: '180x180',
        href: '/apple-touch-icon.png'
      }
    ],
    [
      'script',
      {},
      `
      function resizeIframe(iframe) {
        iframe.height = (iframe.width/16)*9 + "px";
        console.log((iframe.width/16)*9 + "px")
        window.requestAnimationFrame(() => resizeIframe(iframe));
      }`
    ]
  ],

  lastUpdated : true
})
