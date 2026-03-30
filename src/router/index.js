import { createRouter, createWebHistory } from 'vue-router'
import Loader from '../views/Loader.vue'
import Office from '../views/Office.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Loader,
      meta: {
        title: 'Portfolio | Mujtaba Arshia - IT Project Manager',
        metaTags: [
          {
            rel: 'canonical',
            href: 'https://mujtaba.com'
          },
          {
            name: 'title',
            content: 'Portfolio | Mujtaba Arshia - IT Project Manager'
          },
          {
            name: 'description',
            content:
              "Discover Mujtaba Arshia's portfolio. Certified PMP, PSM, and PSPO with 6+ years in IT project management, agile delivery, ERP implementations, and AI-driven process automation."
          },
          {
            name: 'keywords',
            content: 'portfolio, mujtaba arshia, IT project manager, agile lead, PMP, scrum master, ERP, SaaS, digital transformation'
          },
          {
            name: 'author',
            content: 'Mujtaba'
          },
          {
            name: 'robots',
            content: 'index, follow'
          },
          {
            name: 'theme-color',
            content: '#000000'
          },
          {
            name: 'mobile-web-app-capable',
            content: 'yes'
          },
          {
            name: 'apple-mobile-web-app-status-bar-style',
            content: 'black'
          },
          {
            name: 'apple-mobile-web-app-title',
            content: 'Portfolio | Mujtaba Arshia - IT Project Manager'
          },
          {
            name: 'application-name',
            content: 'Portfolio | Mujtaba Arshia - IT Project Manager'
          },
          {
            name: 'twitter:card',
            content: 'summary'
          },
          {
            name: 'twitter:title',
            content: 'Portfolio | Mujtaba Arshia - IT Project Manager'
          },
          {
            name: 'twitter:description',
            content:
              "Discover Mujtaba Arshia's portfolio. Certified PMP, PSM, and PSPO with 6+ years in IT project management, agile delivery, ERP implementations, and AI-driven process automation."
          },
          {
            name: 'twitter:image',
            content: 'https://mujtaba.com/img/logo-portfolio-black.webp'
          },
          {
            name: 'twitter:image:alt',
            content: 'Logo Portfolio Mujtaba'
          },
          {
            property: 'og:type',
            content: 'website'
          },
          {
            property: 'og:title',
            content: 'Portfolio | Mujtaba Arshia - IT Project Manager'
          },
          {
            property: 'og:description',
            content:
              "Discover Mujtaba Arshia's portfolio. Certified PMP, PSM, and PSPO with 6+ years in IT project management, agile delivery, ERP implementations, and AI-driven process automation."
          },
          {
            property: 'og:site_name',
            content: 'Portfolio | Mujtaba Arshia - IT Project Manager'
          },
          {
            property: 'og:url',
            content: 'https://mujtaba.com'
          },
          {
            property: 'og:image',
            content: 'https://mujtaba.com/img/logo-portfolio-black.webp'
          },
          {
            property: 'og:image:alt',
            content: 'Logo Portfolio Mujtaba'
          },
          {
            property: 'og:locale',
            content: 'en_US'
          },
          {
            property: 'og:locale:alternate',
            content: 'fr_FR'
          }
        ]
      }
    },
    {
      path: '/office',
      name: 'Office',
      component: Office,
      meta: {
        title: 'Desktop | Mujtaba Arshia - IT Project Manager',
        metaTags: [
          {
            rel: 'canonical',
            href: 'https://mujtaba.com/office'
          },
          {
            name: 'title',
            content: 'Desktop | Mujtaba Arshia - IT Project Manager'
          },
          {
            name: 'description',
            content:
              "Explore Mujtaba Arshia's interactive portfolio. IT Project Manager & Agile Lead specialising in ERP, SaaS, and digital transformation."
          },
          {
            name: 'keywords',
            content: 'desktop, mujtaba arshia, IT project manager, agile lead, PMP, scrum master, ERP, SaaS, digital transformation'
          },
          {
            name: 'author',
            content: 'Mujtaba'
          },
          {
            name: 'robots',
            content: 'index, follow'
          },
          {
            name: 'theme-color',
            content: '#000000'
          },
          {
            name: 'mobile-web-app-capable',
            content: 'yes'
          },
          {
            name: 'apple-mobile-web-app-status-bar-style',
            content: 'black'
          },
          {
            name: 'apple-mobile-web-app-title',
            content: 'Desktop | Mujtaba Arshia - IT Project Manager'
          },
          {
            name: 'application-name',
            content: 'Desktop | Mujtaba Arshia - IT Project Manager'
          },
          {
            name: 'twitter:card',
            content: 'summary'
          },
          {
            name: 'twitter:title',
            content: 'Desktop | Mujtaba Arshia - IT Project Manager'
          },
          {
            name: 'twitter:description',
            content:
              "Explore Mujtaba Arshia's interactive portfolio. IT Project Manager & Agile Lead specialising in ERP, SaaS, and digital transformation."
          },
          {
            name: 'twitter:image',
            content: 'https://mujtaba.com/img/logo-portfolio-black.webp'
          },
          {
            name: 'twitter:image:alt',
            content: 'Logo Portfolio Mujtaba'
          },
          {
            name: 'og:type',
            content: 'website'
          },
          {
            name: 'og:title',
            content: 'Desktop | Mujtaba Arshia - IT Project Manager'
          },
          {
            name: 'og:description',
            content:
              "Explore Mujtaba Arshia's interactive portfolio. IT Project Manager & Agile Lead specialising in ERP, SaaS, and digital transformation."
          },
          {
            name: 'og:site_name',
            content: 'Desktop | Mujtaba Arshia - IT Project Manager'
          },
          {
            name: 'og:url',
            content: 'https://mujtaba.com/office'
          },
          {
            name: 'og:image',
            content: 'https://mujtaba.com/img/logo-portfolio-black.webp'
          },
          {
            name: 'og:image:alt',
            content: 'Logo Portfolio Mujtaba'
          },
          {
            name: 'og:locale',
            content: 'en_US'
          },
          {
            name: 'og:locale:alternate',
            content: 'fr_FR'
          }
        ]
      }
    }
  ]
})

export default router
