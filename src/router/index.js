import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import HistoryView from '../views/HistoryView.vue'
import TimelineView from '../views/TimelineView.vue'
import CaseStudyView from '../views/CaseStudyView.vue'
import SourcesView from '../views/SourcesView.vue'

export default createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/history', name: 'history', component: HistoryView },
    { path: '/timeline', name: 'timeline', component: TimelineView },
    { path: '/case-studies/:slug', name: 'case-study', component: CaseStudyView },
    { path: '/sources', name: 'sources', component: SourcesView },
  ],
  scrollBehavior(to) {
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    return { top: 0 }
  },
})