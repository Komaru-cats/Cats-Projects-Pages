import {
  createRouter,
  createWebHistory,
  type RouteLocationNormalized,
  type Router,
  type RouteRecordRaw,
} from 'vue-router';
import HomeView from '../views/HomeView.vue';

const DEFAULT_TITLE = 'Komaru Cats Projects';

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    name: 'Home',
    component: HomeView,
    meta: { title: DEFAULT_TITLE },
  },
  {
    path: '/bacaped/advancements',
    name: 'BacapedAdvancements',
    component: () => import('../views/AdvancementTableView.vue'),
    meta: { title: `Enhanced Discoveries — ${DEFAULT_TITLE}` },
  },
  {
    path: '/wb-addon/advancements',
    name: 'WbAddonAdvancements',
    component: () => import('../views/WbAdvancementTableView.vue'),
    meta: { title: `WorldBorder Addon Rewards — ${DEFAULT_TITLE}` },
  },
  {
    path: '/advancements',
    redirect: (to) => ({
      path: '/bacaped/advancements',
      query: to.query,
    }),
  },
];

export const router: Router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

/**
 * Updates the browser document title based on the active route metadata.
 *
 * @param {RouteLocationNormalized} to - The target route being navigated to.
 * @returns {void}
 */
function syncDocumentTitle(to: RouteLocationNormalized): void {
  document.title =
      typeof to.meta.title === 'string' ? to.meta.title : DEFAULT_TITLE;
}

router.afterEach(syncDocumentTitle);