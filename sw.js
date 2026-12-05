/* Service worker for the Pheuan demo (generated). */
const VERSION = "pheuan-eda341db1f";
const SHELL = [
"index.html",
"manifest.webmanifest",
"app/app.css",
"app/app.js",
"app/icon.png",
"app/index.html",
"app/reset.css",
"app/strings-en.js",
"app/style.css",
"app/images/add_friend_icon.png",
"app/images/arrow.png",
"app/images/arrow_l.png",
"app/images/arrow_l_pressed.png",
"app/images/arrow_pressed.png",
"app/images/arrow_pulldown.png",
"app/images/arrow_pulldown_pressed.png",
"app/images/border_bottom_left.png",
"app/images/border_bottom_right.png",
"app/images/border_straight.png",
"app/images/border_top_left.png",
"app/images/border_top_right.png",
"app/images/bottom_separator.png",
"app/images/brand_title.png",
"app/images/button.png",
"app/images/button_big.png",
"app/images/button_big_disabled.png",
"app/images/button_big_light.png",
"app/images/button_big_pressed.png",
"app/images/button_friends.png",
"app/images/button_gray.png",
"app/images/button_gray_middle.png",
"app/images/button_gray_middle_pressed.png",
"app/images/button_gray_pressed.png",
"app/images/button_gray_wide.png",
"app/images/button_gray_wide_pressed.png",
"app/images/button_home.png",
"app/images/button_inbox_empty.png",
"app/images/button_light_wide.png",
"app/images/button_middle.png",
"app/images/button_middle_pressed.png",
"app/images/button_mv1.png",
"app/images/button_mv2.png",
"app/images/button_narrow.png",
"app/images/button_narrow_pressed.png",
"app/images/button_photos.png",
"app/images/button_plus.png",
"app/images/button_plus_pressed.png",
"app/images/button_pressed.png",
"app/images/button_red.png",
"app/images/button_red_middle.png",
"app/images/button_red_middle_pressed.png",
"app/images/button_red_pressed.png",
"app/images/button_red_wide.png",
"app/images/button_red_wide_pressed.png",
"app/images/button_user.png",
"app/images/button_wide.png",
"app/images/button_wide_disabled.png",
"app/images/button_wide_lightblue.png",
"app/images/button_wide_toggle.png",
"app/images/button_x.png",
"app/images/button_x_pressed.png",
"app/images/buttons_bg.png",
"app/images/control_panel_arrow_left.png",
"app/images/control_panel_arrow_right.png",
"app/images/control_panel_friend.png",
"app/images/control_panel_mail.png",
"app/images/control_panel_phone.png",
"app/images/control_panel_photos.png",
"app/images/control_panel_poke.png",
"app/images/control_panel_status.png",
"app/images/control_panel_wall.png",
"app/images/curves.png",
"app/images/event_ok.png",
"app/images/event_overlap.png",
"app/images/event_separator.png",
"app/images/friends_icon.png",
"app/images/friends_search_icon.png",
"app/images/icon_add_comment.png",
"app/images/icon_add_comment_pressed.png",
"app/images/icon_add_comment_s.png",
"app/images/icon_comments.png",
"app/images/icon_comments_pressed.png",
"app/images/icon_comments_s.png",
"app/images/icon_new_friend.png",
"app/images/icon_new_mail.png",
"app/images/icon_phone.png",
"app/images/icon_photo_camera.png",
"app/images/image_empty.png",
"app/images/image_error.png",
"app/images/image_error_88.png",
"app/images/image_error_gray.png",
"app/images/image_title_bg.png",
"app/images/inbox_mail.png",
"app/images/landscape_button_activated.png",
"app/images/landscape_buttons_bg.png",
"app/images/landscape_separator.png",
"app/images/loader.gif",
"app/images/miniview_corner.png",
"app/images/miniview_fb_logo.png",
"app/images/mv_rounded_corner.png",
"app/images/notifications_x.png",
"app/images/open_title.png",
"app/images/open_title_down.png",
"app/images/photo_albums_default.png",
"app/images/photo_default.png",
"app/images/photo_view_arrow_left.png",
"app/images/photo_view_arrow_left_pressed.png",
"app/images/photo_view_arrow_right.png",
"app/images/photo_view_arrow_right_pressed.png",
"app/images/photo_view_bottom_bg.png",
"app/images/pop_up_straight.png",
"app/images/profile_default.png",
"app/images/quote_end_icon.png",
"app/images/quote_start_icon.png",
"app/images/reload.png",
"app/images/reload_pressed.png",
"app/images/s_default.jpg",
"app/images/s_default_square.jpg",
"app/images/shadow.png",
"app/images/splash_bg.png",
"app/images/splash_logo.png",
"app/images/splash_map.png",
"app/images/tab_arrow_left.png",
"app/images/tab_arrow_right.png",
"app/images/table_pop_up_bg.png",
"app/images/tabs_header_bg.png",
"app/images/tag_tapper.png",
"app/images/tag_x.png",
"app/images/top_bar_bg.png",
"app/images/update_status.png",
"app/images/update_status_pressed.png",
"app/images/use_take_controls_bg.png",
"app/images/user_default_square.png",
"icons/apple-touch-icon.png",
"icons/favicon-32.png",
"icons/icon-192.png",
"icons/icon-512.png",
"icons/icon-maskable-512.png"
];
const IMG_CACHE = "pheuan-images";

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(["./"].concat(SHELL))).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION && k !== IMG_CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // Stock photos (randomuser.me portraits, picsum.photos): cache first, keep for offline.
  if (url.hostname === "randomuser.me" || url.hostname.endsWith("picsum.photos")) {
    e.respondWith(
      caches.open(IMG_CACHE).then((c) =>
        c.match(req).then((hit) => hit || fetch(req).then((res) => { c.put(req, res.clone()); return res; }))
      )
    );
    return;
  }

  // App files: cache first, then network.
  if (url.origin === self.location.origin) {
    e.respondWith(
      caches.match(req, { ignoreSearch: true }).then((hit) => hit || fetch(req).then((res) => {
        if (res.ok) caches.open(VERSION).then((c) => c.put(req, res.clone()));
        return res;
      }).catch(() => caches.match("./")))
    );
  }
});
