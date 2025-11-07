import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import ContactView from '@/views/ContactView.vue'
import ProfileView from '@/views/ProfileView.vue'
import { ROUTES } from '@/utils/consts.routes.ts'
import { LS_KEY } from '@/stores/auth.ts'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: ROUTES.HOME,
      name: 'home',
      component: HomeView,
    },
    {
      path: ROUTES.CONTACT,
      name: 'contact',
      component: ContactView,
    },
    {
      path: ROUTES.PROFILE,
      name: 'profile',
      component: ProfileView,
    },
  ],
})

router.beforeEach(async (to, from, next) => {
  if (to.path.startsWith(ROUTES.PROFILE) && !localStorage.getItem(LS_KEY)) {
    next(ROUTES.HOME)
  }
  next()
})

export default router
