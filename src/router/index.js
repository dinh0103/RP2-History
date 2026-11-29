import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import HistoryView from '../views/HistoryView.vue'
import TimelineView from '../views/TimelineView.vue'
import CaseStudyView from '../views/CaseStudyView.vue'

export default createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/history', name: 'history', component: HistoryView },
    { path: '/timeline', name: 'timeline', component: TimelineView },
    { path: '/case-studies/:slug', name: 'case-study', component: CaseStudyView },
  ],
  scrollBehavior: () => ({ top: 0 }),
})