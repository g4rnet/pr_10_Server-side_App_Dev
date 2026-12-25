// Маршрути SPA. Самі сторінки (студенти, предмети, успішність) — у journal-core.js,
// однакові з ПР9.
const router = new VueRouter({
  routes: [
    { path: "/", redirect: "/students" },
    { path: "/students", component: JournalPages.students },
    { path: "/subjects", component: JournalPages.subjects },
    { path: "/performance", component: JournalPages.performance },
  ],
});

// Назва вкладки така сама, як на сторінках ПР9
router.afterEach((to) => {
  const titles = { "/students": "Студенти", "/subjects": "Предмети", "/performance": "Успішність" };
  document.title = titles[to.path] + " — Журнал";
});

new Vue({
  el: ".wr",
  router,
  data: {
    menu: [
      { path: "/students", title: "Студенти" },
      { path: "/subjects", title: "Предмети" },
      { path: "/performance", title: "Успішність" },
    ],
  },
  methods: {
    page(path) {
      this.$router.replace(path);
    },
  },
});
