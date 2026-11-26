import { createRouter, createWebHistory } from 'vue-router'
import DefaultLayout from '@/layouts/DefaultLayout.vue'
import CenteredLayout from '@/layouts/CenteredLayout.vue'
import HomeView from '@/views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: DefaultLayout,
      children: [
        { path: '', name: 'home', component: HomeView },
        // We import AboutView dynamically (lazy-loading)
        { path: 'examples', name: 'examples', component: () => import('@/views/ExamplesView.vue') },

        { path: '/events', name: 'events', component: () => import('@/views/EventsView.vue') },  
      ]
    },
    // The following route is used for the 404 page (catch-all error handler)
    {
      path: '/:pathMatch(.*)*',
      component: CenteredLayout,
      children: [
        {
          path: '',
          name: 'not-found',
          component: () => import('@/views/NotFoundView.vue'),
          props: true
        }
      ]
    }

    
  ],
})

export default router
