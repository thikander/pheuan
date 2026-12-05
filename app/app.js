/* Pheuan: a click-through sample social app in the style of a 2010 phone widget.
   All data below is made up; nothing is sent anywhere. */
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var S = function (name, fallback) { return (typeof window[name] === "string") ? window[name] : fallback; };

  /* ---------------- labels (element id -> string variable, from the original scripts) ---------------- */
  var LABELS = {
    about_back: "btn_back", about_top_subtitle: "lbl_about", back: "btn_back",
    bottom_button_friends: "menu_friends", bottom_button_home: "menu_home", bottom_button_inbox_empty: "menu_inbox",
    bottom_button_photos: "menu_photos", bottom_button_user: "menu_profile", btn_compose_send: "btn_compose_send",
    compose_top_subtitle_text: "title_compose", control_panel_add_friend_text: "btn_usernotvisible_add_as_friend",
    control_panel_send_message_text: "btn_usernotvisible_send_a_message", device_photos_back: "btn_back",
    event_description_add_calendar: "btn_event_add_to_calendar", event_description_add_event_info: "lbl_event_click_to_add_to_calendar",
    event_description_attending: "lbl_event_att", event_description_maybe_attending: "lbl_event_maybe_att",
    event_description_not_attending: "lbl_event_not_att", event_description_table_info: "lbl_event_description",
    event_table_info_title: "lbl_event_table_event_info", event_table_info_title_rsvp: "lbl_event_table_your_rsvp",
    friendsEveryOneTab: "tab_friends_everyone", friendsFindTab: "tab_friends_label_find", friendsNextPage: "btn_pagination_next",
    friendsPhonebookTab: "tab_friends_phoonebook", friendsPrevPage: "btn_pagination_prev", friendsStatusTab: "tab_friends_status",
    friends_exit_button: "btn_exit", home_exit_button: "btn_exit", home_loader_text: "pr_loading",
    home_tab_events: "tab_home_events", home_tab_news: "tab_home_newsfeed", inbox_back: "btn_back", inbox_exit_button: "btn_exit",
    inbox_tab_inbox: "tab_inbox_inbox", inbox_tab_sent: "tab_inbox_sent", 
    login_exit_button: "btn_exit", 
    photo_view_portrait_back: "btn_photoview_back", photo_view_portrait_tags: "btn_photoview_tags",
    photos_back: "lbl_albumchoose_popup_album", photos_exit_button: "btn_exit", photos_next_page: "btn_pagination_next",
    photos_prev_page: "btn_pagination_prev", pokes_top_subtitle: "btn_home_notifications_pokes",
    startup_text_vertical: "lbl_startup_text",
    static_loading_screen_text: "lbl_startup_text", user_control_panel_call: "btn_friend_call",
    user_control_panel_message: "lbl_compose_message", user_control_panel_poke: "btn_friend_poke", user_loader_text: "pr_loading",
    user_tab_info: "tab_user_info", user_tab_photos: "tab_friend_photos", user_tab_wall: "tab_user_wall",
    user_top_button_exit: "btn_exit", user_top_button_log_out: "btn_logout", user_write_on_wall_text: "btn_friend_writeonwall",
    compose_label_to_text: "lbl_compose_to", compose_label_subject_text: "lbl_compose_subject", compose_label_message_text: "lbl_compose_message"
  };
  var FALLBACK = { bottom_button_user: "Profile", compose_label_to_text: "To:", compose_label_subject_text: "Subject:",
    compose_label_message_text: "Message:", btn_compose_send: "Send", photos_back: "Albums" };
  Object.keys(LABELS).forEach(function (id) {
    var el = $(id); if (!el) return;
    var v = S(LABELS[id], FALLBACK[id] || null);
    if (v != null) el.innerHTML = v;
  });

  /* ---------------- sample data ---------------- */
  /* Realistic stock images (stock portraits from randomuser.me, photos from picsum.photos).
     When they can't load (offline before the first visit), a drawn placeholder is swapped in. */
  var PORTRAIT = {
    "ธนกร สมบูรณ์ชัย": "men/90", "พิมพ์ชนก ศรีสุข": "women/2", "ณัฐวุฒิ ใจดี": "men/4", "กมลชนก วงศ์ทอง": "women/17",
    "ธีรพงษ์ แสงอรุณ": "men/26", "ปิยะธิดา บุญมา": "women/48", "ศุภชัย รัตนพันธ์": "men/67", "อรอุมา ทองคำ": "women/51",
    "วรวุฒิ พรหมมา": "men/56", "ชนิดา สุวรรณศรี": "women/85", "อนุชา มณีวงศ์": "men/94"
  };
  var PHOTO_SEEDS = ["lapland", "sunsetbeach", "nightcity", "fjord", "meadow", "blossom", "roadtrip", "mountainlake", "cafe", "snowday"];
  var IMG_FALLBACK = {};
  document.addEventListener("error", function (e) {
    var t = e.target;
    if (t && t.tagName === "IMG" && IMG_FALLBACK[t.src] && t.src !== IMG_FALLBACK[t.src]) t.src = IMG_FALLBACK[t.src];
  }, true);
  function avatar(name, size) {
    var key = PORTRAIT[name];
    if (!key) return avatarDrawn(name, size);
    var url = "https://randomuser.me/api/portraits/" + (size > 64 ? "" : "med/") + key + ".jpg";
    IMG_FALLBACK[url] = avatarDrawn(name, size);
    return url;
  }
  function photo(i, w, h) {
    w = w || 320; h = h || 240;
    var s = 2 * Math.max(w, 160);   // ask for a sharper image than the box (retina)
    var url = "https://picsum.photos/seed/" + PHOTO_SEEDS[i % PHOTO_SEEDS.length] + "/" + s + "/" + Math.round(s * h / w);
    IMG_FALLBACK[url] = photoDrawn(i, w, h);
    return url;
  }

  var COLORS = ["#6d84b4", "#d0752c", "#4f9a62", "#a04f8c", "#c9a227", "#3e8fb0", "#b5493f", "#7a6bb5"];
  function avatarDrawn(name, size) {
    var initials = name.split(" ").map(function (p) { return p[0]; }).join("").slice(0, 2);
    var c = COLORS[name.length % COLORS.length];
    var svg = "<svg xmlns='http://www.w3.org/2000/svg' width='" + size + "' height='" + size + "' viewBox='0 0 50 50'>" +
      "<rect width='50' height='50' fill='" + c + "'/><circle cx='25' cy='19' r='10' fill='rgba(255,255,255,.35)'/>" +
      "<path d='M7 50c2-12 9-17 18-17s16 5 18 17z' fill='rgba(255,255,255,.35)'/>" +
      "<text x='25' y='31' font-family='Tahoma' font-weight='bold' font-size='16' fill='#fff' text-anchor='middle'>" + initials + "</text></svg>";
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg).replace(/'/g, "%27");
  }
  var SCENES = [["#87b5e8", "#f5d99a", "#4f8a4b"], ["#f3a46b", "#f9d77e", "#5b4a6b"], ["#2a3d66", "#5a7bb5", "#1e2a3f"],
                ["#9bd3e8", "#e9f4f8", "#2f7aa0"], ["#c7e3a6", "#fff6c9", "#6a9b3f"], ["#e8b7c8", "#fbe3c6", "#8a5a7a"]];
  function photoDrawn(i, w, h) {
    var s = SCENES[i % SCENES.length]; w = w || 320; h = h || 240;
    var svg = "<svg xmlns='http://www.w3.org/2000/svg' width='" + w + "' height='" + h + "' viewBox='0 0 320 240'>" +
      "<defs><linearGradient id='g' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='" + s[0] + "'/><stop offset='1' stop-color='" + s[1] + "'/></linearGradient></defs>" +
      "<rect width='320' height='240' fill='url(#g)'/><circle cx='" + (60 + i * 37 % 200) + "' cy='70' r='26' fill='#fff' opacity='.7'/>" +
      "<path d='M0 240 L0 170 Q60 " + (120 + i * 9 % 40) + " 130 165 T260 150 T320 160 L320 240z' fill='" + s[2] + "'/>" +
      "<path d='M0 240 L0 205 Q90 175 180 200 T320 195 L320 240z' fill='" + s[2] + "' opacity='.6'/></svg>";
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg).replace(/'/g, "%27");
  }

  var ME = { id: "me", name: "ธนกร สมบูรณ์ชัย", status: "ลองเล่นเฟซบุ๊กบน N8 ตัวใหม่ เร็วดีแฮะ", time: "ประมาณ 1 ชั่วโมงที่แล้ว", network: "กรุงเทพฯ", birthday: "15 เมษายน", phone: "081-234-5678" };
  var PEOPLE = [
    { id: "p1", name: "พิมพ์ชนก ศรีสุข", status: "หนาวมากกก อยู่ดอยอินทนนท์ ไม่มีสัญญาณเลย", time: "2 ชั่วโมงที่แล้ว", network: "เชียงใหม่", birthday: "3 มีนาคม", phone: "089-111-2233" },
    { id: "p2", name: "ณัฐวุฒิ ใจดี", status: "วันพฤหัสใครว่างไปเตะบอลกัน", time: "5 ชั่วโมงที่แล้ว", network: "กรุงเทพฯ", birthday: "19 กรกฎาคม", phone: "086-222-3344" },
    { id: "p3", name: "กมลชนก วงศ์ทอง", status: "กาแฟเย็นแก้วที่สามของวัน", time: "เมื่อวาน", network: "ขอนแก่น", birthday: "8 ตุลาคม", phone: "084-333-4455" },
    { id: "p4", name: "ธีรพงษ์ แสงอรุณ", status: "เปลี่ยนเบอร์ใหม่แล้วนะ ทักมาได้", time: "เมื่อวาน", network: "นนทบุรี", birthday: "27 มกราคม", phone: "082-444-5566" },
    { id: "p5", name: "ปิยะธิดา บุญมา", status: "กลับจากกระบี่แล้ว เดี๋ยวลงรูปนะ", time: "2 วันที่แล้ว", network: "ภูเก็ต", birthday: "14 พฤษภาคม", phone: "087-555-6677" },
    { id: "p6", name: "ศุภชัย รัตนพันธ์", status: "อ่านหนังสือสอบไฟนอล... ขอกำลังใจหน่อย", time: "3 วันที่แล้ว", network: "หาดใหญ่", birthday: "2 ธันวาคม", phone: "083-666-7788" },
    { id: "p7", name: "อรอุมา ทองคำ", status: "ลองทำขนมครกเองครั้งแรก รอดด้วย", time: "4 วันที่แล้ว", network: "อยุธยา", birthday: "30 สิงหาคม", phone: "085-777-8899" },
    { id: "p8", name: "วรวุฒิ พรหมมา", status: "ฝนตกทั้งวัน รถติดยาวเลย", time: "สัปดาห์ที่แล้ว", network: "กรุงเทพฯ", birthday: "11 กุมภาพันธ์", phone: "080-888-9900" },
    { id: "p9", name: "ชนิดา สุวรรณศรี", status: "คืนนี้ไปดูคอนเสิร์ต ตื่นเต้นมาก", time: "สัปดาห์ที่แล้ว", network: "นครราชสีมา", birthday: "6 มิถุนายน", phone: "088-999-0011" },
    { id: "p10", name: "อนุชา มณีวงศ์", status: "ขับรถเที่ยวเหนือวันที่ 3 ถึงน่านแล้ว", time: "2 สัปดาห์ที่แล้ว", network: "เชียงราย", birthday: "21 กันยายน", phone: "081-000-1122" }
  ];
  var BY_ID = { me: ME }; PEOPLE.forEach(function (p) { BY_ID[p.id] = p; });

  var ICON_STATUS = "images/update_status.png", ICON_PHOTO = "images/icon_photo_camera.png",
      ICON_FRIEND = "images/icon_new_friend.png", ICON_COMMENT = "images/icon_comments_s.png";
  var NOW = new Date();
  function daysAgo(n) { var d = new Date(NOW); d.setDate(d.getDate() - n); return d; }
  var STORIES = [
    { day: 0, actor: "p1", icon: ICON_PHOTO, text: "พิมพ์ชนก ศรีสุข เพิ่มรูปใหม่ 3 รูปในอัลบั้ม ดอยอินทนนท์", photos: [0, 3, 4], comments: 4 },
    { day: 0, actor: "p2", icon: ICON_STATUS, text: "ณัฐวุฒิ ใจดี วันพฤหัสใครว่างไปเตะบอลกัน", comments: 7 },
    { day: 0, actor: "p4", icon: ICON_FRIEND, text: "ธีรพงษ์ แสงอรุณ และ อรอุมา ทองคำ เป็นเพื่อนกันแล้ว", comments: 0 },
    { day: 1, actor: "p3", icon: ICON_STATUS, text: "กมลชนก วงศ์ทอง กาแฟเย็นแก้วที่สามของวัน", comments: 2 },
    { day: 1, actor: "p5", icon: ICON_PHOTO, text: "ปิยะธิดา บุญมา เพิ่มรูปใหม่ 1 รูป", photos: [1], comments: 5 },
    { day: 1, actor: "p7", icon: ICON_COMMENT, text: "อรอุมา ทองคำ แสดงความคิดเห็นในรูปของ อนุชา มณีวงศ์", comments: 1 },
    { day: 3, actor: "p6", icon: ICON_STATUS, text: "ศุภชัย รัตนพันธ์ อ่านหนังสือสอบไฟนอล... ขอกำลังใจหน่อย", comments: 12 },
    { day: 3, actor: "p10", icon: ICON_PHOTO, text: "อนุชา มณีวงศ์ เพิ่มรูปใหม่ 2 รูปในอัลบั้ม เที่ยวน่าน", photos: [2, 5], comments: 3 }
  ];
  var EVENTS = [
    { title: "เตะบอลวันพฤหัส", when: "วันพฤหัสบดี 18:00 - 20:00", where: "สนามฟุตบอลสวนลุมพินี", host: "p2", rsvp: "Attending", photo: 4,
      desc: "เตะ 7 คน ใครก็มาได้ ฝีมือไม่ต้องเทพ เอาน้ำมาเองด้วย ใส่เสื้อสีเข้มกับสีอ่อนมาสำรองนะ" },
    { title: "งานวันเกิดปิยะธิดา", when: "วันเสาร์ 19:30", where: "ร้านหมูกระทะ ลาดพร้าว", host: "p5", rsvp: "Maybe attending", photo: 1,
      desc: "มาฉลองวันเกิดกัน! จองโต๊ะไว้ 12 คน" },
    { title: "ทำบุญตักบาตรวันพระ", when: "วันอังคารหน้า 06:30", where: "วัดพระธาตุดอยสุเทพ", host: "p1", rsvp: "Not replied", photo: 3,
      desc: "ไปตักบาตรตอนเช้าแล้วกินข้าวต้มด้วยกัน" }
  ];
  var ALBUMS = [
    { title: "ดอยอินทนนท์", owner: "me", size: 6, cover: 0 },
    { title: "Mobile Uploads", owner: "me", size: 9, cover: 2 },
    { title: "Profile Pictures", owner: "me", size: 4, cover: 5 },
    { title: "ทะเลกระบี่", owner: "me", size: 8, cover: 3 }
  ];
  var THREADS = [
    { with: "p1", subject: "รูปเที่ยวดอย", snippet: "เดี๋ยวคืนนี้ลงที่เหลือให้นะ", date: "Today at 10:42", unread: true,
      msgs: [["p1", "เห็นรูปทะเลหมอกยังง สวยมาก"], ["me", "เห็นแล้ว สวยจริง ลงที่เหลือด้วยดิ"], ["p1", "เดี๋ยวคืนนี้ลงที่เหลือให้นะ"]] },
    { with: "p2", subject: "เตะบอล", snippet: "พฤหัสนี้ไปด้วยคน", date: "Today at 08:15", unread: true,
      msgs: [["p2", "พฤหัสไปเตะบอลป่ะ"], ["me", "พฤหัสนี้ไปด้วยคน"]] },
    { with: "p5", subject: "สุขสันต์วันเกิด", snippet: "ขอบคุณมากเลยน้า", date: "Yesterday at 21:03", unread: false,
      msgs: [["me", "สุขสันต์วันเกิดนะปิยะธิดา"], ["p5", "ขอบคุณมากเลยน้า"]] },
    { with: "p8", subject: "ฝนตก", snippet: "เสาร์นี้ยังไปกันอยู่มั้ย", date: "Monday at 17:20", unread: false,
      msgs: [["p8", "เสาร์นี้ยังไปกันอยู่มั้ย"]] }
  ];
  var WALL = [
    { from: "p3", text: "ยินดีต้อนรับสู่เฟซบุ๊กบนมือถือ :)", time: "3 ชั่วโมงที่แล้ว" },
    { from: "p9", text: "เมื่อคืนสนุกมาก ไว้เจอกันใหม่", time: "เมื่อวาน" },
    { from: "p6", text: "ส่งชีทวันอังคารให้หน่อยได้มั้ย", time: "2 วันที่แล้ว" }
  ];
  var POKES = ["p4", "p9"];
  var REQUESTS = ["p6", "p10"];

  /* ---------------- helpers ---------------- */
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function show(id, on) { var e = $(id); if (!e) return; if (on) e.classList.remove("hidden"); else e.classList.add("hidden"); }
  function clear(id) { var e = $(id); if (e) e.innerHTML = ""; return e; }
  function lastRow(ul) { if (ul && ul.lastChild) ul.lastChild.className += " last"; }
  function tap(node, fn) {
    node.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); fn.call(node, e); });
    node.addEventListener("pointerdown", function () { node.classList.add("pressed"); });
    ["pointerup", "pointerleave", "pointercancel"].forEach(function (t) { node.addEventListener(t, function () { node.classList.remove("pressed"); }); });
  }
  var toastTimer;
  function toast(msg) {
    var t = $("demo_toast"); if (!t) { t = el("div"); t.id = "demo_toast"; $("container").appendChild(t); }
    t.textContent = msg; t.classList.add("show"); clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("show"); }, 1600);
  }
  function dayTitle(n) {
    if (n === 0) return S("lbl_timestyle_today", "Today");
    if (n === 1) return S("lbl_timestyle_yesterday", "Yesterday");
    var d = daysAgo(n);
    return d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
  }

  /* ---------------- screens & top bar ---------------- */
  var SCREENS = ["home", "friend_requests", "pokes", "event_description", "user", "user_not_visible", "friends", "photos",
                 "photo_albums", "device_photos", "compose", "inbox", "conversation", "comments"];
  var TOP_BUTTONS = ["back", "home_camera_button", "user_top_button_log_out", "photo_albums_camera_button", "photos_back",
                     "device_photos_back", "inbox_back", "inbox_compose_button", "login_exit_button", "home_exit_button",
                     "user_top_button_exit", "friends_exit_button", "photos_exit_button", "inbox_exit_button",
                     "photos_camera_button", "device_photos_camera_button"];
  var MENU = { home: "bottom_button_home", user: "bottom_button_user", friends: "bottom_button_friends",
               photos: "bottom_button_photos", inbox: "bottom_button_inbox_empty" };
  var history = [];
  var current = null;

  function setTop(left, right) {
    TOP_BUTTONS.forEach(function (id) { show(id, false); });
    (left || []).concat(right || []).forEach(function (id) { show(id, true); });
  }
  function setMenu(section) {
    Object.keys(MENU).forEach(function (k) {
      var b = $(MENU[k]); if (!b) return;
      b.parentNode.classList.toggle("activated", k === section);
    });
  }
  function go(screen, opts, isBack) {
    opts = opts || {};
    if (!isBack && current) history.push(current);
    current = { screen: screen, opts: opts };
    SCREENS.forEach(function (s) { show(s, s === screen); });
    show("about", false);
    var root = RENDER[screen]; if (root) root(opts);
    $("content").scrollTop = 0;
  }
  function goSection(screen, opts) { history = []; current = null; go(screen, opts); }
  function back() {
    var prev = history.pop();
    if (prev) { current = null; go(prev.screen, prev.opts, true); }
  }

  /* ---------------- tabs ---------------- */
  function tabs(ids, active, onPick) {
    ids.forEach(function (id) {
      var t = $(id); if (!t) return;
      t.classList.remove("activated");
      t.classList.toggle("toggle", id === active);
      t.onclick = function (e) { e.preventDefault(); onPick(id); };
    });
  }

  /* ---------------- story list (news feed / wall) ---------------- */
  function storyRow(ul, st) {
    var li = el("li");
    var ic = el("div", "cell event_icon"); var img = el("img"); img.src = st.icon; ic.appendChild(img); li.appendChild(ic);
    var d = el("div", "cell event_description"); d.appendChild(document.createTextNode(st.text));
    if (st.photos && st.photos.length) {
      d.appendChild(el("br"));
      st.photos.forEach(function (p) {
        var w = el("div"); w.style.cssFloat = "left";
        var pi = el("img", "event_added_photo"); pi.src = photo(p, 160, 120); w.appendChild(pi); d.appendChild(w);
        tap(w, function () { openPhoto(p, st.photos); });
      });
    }
    li.appendChild(d);
    var c;
    if (st.comments > 0) { c = el("a", "cell event_command button_number_comments", "<span>" + st.comments + "</span>"); }
    else { c = el("a", "cell event_command button_add_comments"); }
    c.href = "#"; tap(c, function () { go("comments", { story: st }); });
    li.appendChild(c);
    tap(li, function () { openUser(st.actor); });
    ul.appendChild(li);
  }

  /* ---------------- renderers ---------------- */
  var homeTab = "home_tab_news";
  var RENDER = {
    home: function () {
      setTop(["home_camera_button"], ["home_exit_button"]); setMenu("home");
      show("notifications_container", true);
      var counts = { home_notify_inbox: THREADS.filter(function (t) { return t.unread; }).length,
                     home_notify_pokes: POKES.length, home_notify_requests: REQUESTS.length };
      Object.keys(counts).forEach(function (id) { var s = $(id).querySelector("span"); if (s) s.textContent = counts[id]; });
      tabs(["home_tab_news", "home_tab_events"], homeTab, function (id) { homeTab = id; RENDER.home(); });
      show("home_news", homeTab === "home_tab_news"); show("home_events", homeTab === "home_tab_events");
      if (homeTab === "home_tab_news") renderNews(); else renderEvents();
    },
    user: function (o) {
      var p = BY_ID[o.id || "me"]; var mine = p === ME;
      setTop(mine ? ["user_top_button_log_out"] : ["back"], ["user_top_button_exit"]); setMenu(mine ? "user" : null);
      $("user_image_picture").src = avatar(p.name, 100);
      $("user_name").textContent = p.name; $("user_status").textContent = p.status; $("user_status_time").textContent = p.time;
      if (!o.tab) { show("friend_controls", false); show("me_controls", true); }
      show("user_tab_photos", !mine);
      var tab = o.tab || "user_tab_wall";
      tabs(["user_tab_wall", "user_tab_info", "user_tab_photos"], tab, function (id) { current.opts = { id: p.id, tab: id }; RENDER.user(current.opts); });
      show("user_profile_wall", tab === "user_tab_wall"); show("user_profile_info", tab === "user_tab_info"); show("user_profile_photos", tab === "user_tab_photos");
      show("write_on_wall_button", tab === "user_tab_wall");
      if (tab === "user_tab_wall") {
        var w = clear("user_profile_wall"); var c = el("center"); w.appendChild(c);
        c.appendChild(el("span", "ul_title", S("tab_user_wall", "Wall")));
        var ul = el("ul", "ul_list"); c.appendChild(ul);
        (mine ? WALL : WALL.slice(0, 2)).forEach(function (m, i) {
          storyRow(ul, { actor: m.from, icon: ICON_STATUS, text: BY_ID[m.from].name + " " + m.text, comments: i });
        });
        lastRow(ul);
      } else if (tab === "user_tab_info") {
        var inf = clear("user_profile_info"); var ce = el("center"); inf.appendChild(ce);
        ce.appendChild(el("span", "ul_title", S("lbl_userinfo_basic_info", "Basic Information")));
        var ul2 = el("ul", "ul_list no_arrow"); ce.appendChild(ul2);
        [["Networks", "Thailand"], ["Birthday", p.birthday], ["Mobile", p.phone], ["Current City", p.network]]
          .forEach(function (r) { var li = el("li"); li.appendChild(el("div", "cell data_label", r[0])); li.appendChild(el("div", "cell data_label_value", r[1])); ul2.appendChild(li); });
        lastRow(ul2);
      } else {
        var ph = clear("user_profile_photos"); var pc = el("div", "photos_container"); ph.appendChild(pc);
        for (var i = 0; i < 6; i++) photoThumb(pc, i, [0, 1, 2, 3, 4, 5]);
        pc.appendChild(el("div", "clear"));
      }
    },
    friends: function (o) {
      setTop([], ["friends_exit_button"]); setMenu("friends");
      var tab = (o && o.tab) || "friendsStatusTab";
      tabs(["friendsStatusTab", "friendsPhonebookTab", "friendsEveryOneTab", "friendsFindTab"], tab, function (id) { current.opts = { tab: id }; RENDER.friends(current.opts); });
      var ul = clear("friends_content");
      if (tab === "friendsFindTab") {
        ul.innerHTML = "<div class='no_data'>" + S("msg_friend_find_enter_name", "Enter a name to search for people") + "</div>"; return;
      }
      var list = PEOPLE.slice().sort(function (a, b) { return a.name.localeCompare(b.name, "th"); });
      if (tab === "friendsPhonebookTab") list = list.filter(function (p, i) { return i % 2 === 0; });
      var letter = "";
      list.forEach(function (p) {
        if (tab !== "friendsStatusTab" && p.name[0] !== letter) { letter = p.name[0]; ul.appendChild(el("li", "letter", letter)); }
        var li = el("li", "friend");
        var ic = el("div", "img cell"); var im = el("img"); im.src = avatar(p.name, 50); ic.appendChild(im); li.appendChild(ic);
        var c = el("div", "cell");
        c.innerHTML = "<div class='user_name'>" + p.name + "</div>" + (tab === "friendsStatusTab" ? "<div class='user_status'>" + p.status + "</div><div class='friends_date'>" + p.time + "</div>" : "");
        li.appendChild(c);
        if (tab === "friendsPhonebookTab") {
          var call = el("div", "call cell"); var b = el("a", "button button_narrow button_call_friend", "<img src='images/icon_phone.png'/>"); b.href = "#";
          tap(b, function () { toast("Calling " + p.name + "…"); }); call.appendChild(b); li.appendChild(call);
        }
        tap(li, function () { openUser(p.id); });
        ul.appendChild(li);
      });
      lastRow(ul);
    },
    photo_albums: function () {
      setTop(["photo_albums_camera_button"], ["photos_exit_button"]); setMenu("photos");
      $("photo_albums_title").textContent = S("title_photos_albums", "Photo Albums");
      var ul = clear("photo_albums_content");
      ALBUMS.forEach(function (a) {
        var li = el("li");
        var ic = el("div", "img cell"); var ac = el("div", "album_image_container"); var cr = el("div", "cropper");
        var im = el("img"); im.src = photo(a.cover, 120, 90); cr.appendChild(im); ac.appendChild(cr); ic.appendChild(ac); li.appendChild(ic);
        var d = el("div", "album_title_description cell", "<div class='user_name'>" + a.title + "</div><div class='user_status'>" +
          (S("lbl_photoalbum_nmb_photos", "{0} photos").replace("{0}", a.size)) + "</div>");
        li.appendChild(d);
        tap(li, function () { go("photos", { album: a }); });
        ul.appendChild(li);
      });
      lastRow(ul);
    },
    photos: function (o) {
      setTop(["photos_back"], ["photos_camera_button"]); setMenu("photos");
      var a = o.album || ALBUMS[0];
      $("photos_title").textContent = a.title;
      var pc = clear("photos_container"); var ids = [];
      for (var i = 0; i < a.size; i++) ids.push((a.cover + i) % SCENES.length);
      ids.forEach(function (p) { photoThumb(pc, p, ids); });
      pc.appendChild(el("div", "clear"));
      $("photos_page_text").textContent = "Page 1 of 1";
    },
    inbox: function (o) {
      setTop(["inbox_compose_button"], ["inbox_exit_button"]); setMenu("inbox");
      var tab = (o && o.tab) || "inbox_tab_inbox";
      tabs(["inbox_tab_inbox", "inbox_tab_sent"], tab, function (id) { current.opts = { tab: id }; RENDER.inbox(current.opts); });
      var ul = clear("inbox_message_table");
      THREADS.forEach(function (t) {
        if (tab === "inbox_tab_sent" && t.msgs[t.msgs.length - 1][0] !== "me") return;
        var p = BY_ID[t.with];
        var li = el("li", t.unread && tab === "inbox_tab_inbox" ? "unread" : "");
        var ic = el("div", "img cell"); var im = el("img"); im.src = avatar(p.name, 50); ic.appendChild(im); li.appendChild(ic);
        li.appendChild(el("div", "cell", "<div class='user_name'>" + p.name + "</div><div class='message_title'>" + t.subject +
          "</div><div class='user_status'>" + t.snippet + "</div><div class='date'>" + t.date + "</div>"));
        tap(li, function () { t.unread = false; updateMailBadge(); go("conversation", { thread: t }); });
        ul.appendChild(li);
      });
      lastRow(ul);
    },
    conversation: function (o) {
      setTop(["inbox_back"], []); setMenu("inbox");
      var t = o.thread; var box = clear("conversation_content");
      box.appendChild(el("div", "top_subtitle", t.subject));
      t.msgs.forEach(function (m) { box.appendChild(bubble(m[0], m[1])); });
      box.appendChild(replyBox("Reply to " + BY_ID[t.with].name.split(" ")[0]));
    },
    comments: function (o) {
      setTop(["back"], []);
      var st = o.story; var box = clear("comments_content");
      var ul = el("ul", "ul_list no_arrow"); var c = el("center"); c.appendChild(ul); box.appendChild(c);
      storyRow(ul, { actor: st.actor, icon: st.icon, text: st.text, photos: st.photos, comments: 0 });
      ul.lastChild.querySelector(".event_command").remove();
      var names = ["p3", "p7", "p9", "p2", "p5"];
      var lines = ["สวยมากกก", "555+ ชอบ", "ไปอีกเมื่อไหร่ ชวนด้วย", "ไปด้วยคน", "ว้าว!"];
      for (var i = 0; i < Math.min(st.comments || 0, 5); i++) box.appendChild(bubble(names[i], lines[i]));
      box.appendChild(replyBox(S("btn_comments_add_comment", "Add a comment")));
    },
    friend_requests: function () {
      setTop(["back"], []);
      $("friend_requests_title").textContent = S("lbl_home_notifications_x_friends_requests", "{0} friend requests").replace("{0}", REQUESTS.length);
      var ul = clear("friends_requests_list");
      REQUESTS.forEach(function (id) {
        var p = BY_ID[id]; var li = el("li");
        var ic = el("div", "img cell"); var im = el("img"); im.src = avatar(p.name, 50); ic.appendChild(im); li.appendChild(ic);
        var c = el("div", "cell", "<div class='user_name'>" + p.name + "</div>");
        var acc = el("a", "button button_middle", S("btn_friendrequests_accept", "Confirm")); acc.href = "#";
        var ign = el("a", "button button_gray", S("btn_friendrequests_ignore", "Ignore")); ign.href = "#";
        tap(acc, function () { c.innerHTML = "<div class='msg_ignore'>" + S("lbl_friends_request_accepted", "Request accepted") + "</div>"; });
        tap(ign, function () { c.innerHTML = "<div class='msg_ignore'>" + S("lblfriends_request_ignored", "Request ignored") + "</div>"; });
        c.appendChild(acc); c.appendChild(ign); li.appendChild(c); ul.appendChild(li);
      });
      lastRow(ul);
    },
    pokes: function () {
      setTop(["back"], []);
      var ul = clear("pokes_list");
      POKES.forEach(function (id) {
        var p = BY_ID[id]; var li = el("li");
        var ic = el("div", "img cell"); var im = el("img"); im.src = avatar(p.name, 50); ic.appendChild(im); li.appendChild(ic);
        var c = el("div", "cell", "<div class='user_name'>" + p.name + " poked you.</div>");
        var pb = el("a", "button button_wide", S("btn_pokes_poke_back", "Poke back")); pb.href = "#";
        var rm = el("a", "button button_gray", S("btn_pokes_remove", "Remove")); rm.href = "#";
        tap(pb, function () { c.innerHTML = "<div class='msg_ignore'>You poked " + p.name + ".</div>"; });
        tap(rm, function () { li.remove(); });
        c.appendChild(pb); c.appendChild(rm); li.appendChild(c); ul.appendChild(li);
      });
      lastRow(ul);
    },
    event_description: function (o) {
      setTop(["back"], []); setMenu("home");
      var ev = o.event;
      $("event_description_image").src = photo(ev.photo, 100, 100);
      $("event_description_title").textContent = ev.title;
      $("event_description_tagline").textContent = "Hosted by " + BY_ID[ev.host].name;
      var ul = clear("event_description_info");
      [["When", ev.when], ["Where", ev.where], ["Host", BY_ID[ev.host].name]].forEach(function (r) {
        var li = el("li"); li.appendChild(el("div", "cell data_label", r[0])); li.appendChild(el("div", "cell data_label_value", r[1])); ul.appendChild(li);
      });
      lastRow(ul);
      $("event_description_avail").innerHTML = "<div class='cell event_description'>" + S("lbl_event_no_overlap", "You don't have any overlap with other events.") + "</div>";
      $("event_description_description").textContent = ev.desc;
      [["event_description_attending", "Attending"], ["event_description_maybe_attending", "Maybe attending"], ["event_description_not_attending", "Not attending"]]
        .forEach(function (b) { $(b[0]).onclick = function (e) { e.preventDefault(); ev.rsvp = b[1]; toast("RSVP: " + b[1]); }; });
      $("event_description_add_calendar").onclick = function (e) { e.preventDefault(); toast("Added to phone calendar"); };
    },
    compose: function (o) {
      setTop(["inbox_back"], []); setMenu("inbox");
      $("compose_to").value = o && o.to ? BY_ID[o.to].name : "";
      $("compose_subject").value = ""; $("compose_message").value = "";
      $("btn_compose_send").onclick = function (e) { e.preventDefault(); toast("Message sent"); back(); };
    }
  };

  function renderNews() {
    var box = clear("home_news"); var c = el("center"); box.appendChild(c);
    var lastDay = -1, ul = null;
    STORIES.forEach(function (st) {
      if (st.day !== lastDay) { if (ul) lastRow(ul); lastDay = st.day; c.appendChild(el("span", "ul_title", dayTitle(st.day))); ul = el("ul", "ul_list no_arrow"); c.appendChild(ul); }
      storyRow(ul, st);
    });
    if (ul) lastRow(ul);
  }
  function renderEvents() {
    var box = clear("home_events"); var c = el("center"); box.appendChild(c);
    c.appendChild(el("span", "ul_title", S("lbl_events_upcoming", "Upcoming events")));
    var ul = el("ul", "ul_list"); c.appendChild(ul);
    EVENTS.forEach(function (ev) {
      var li = el("li");
      var ic = el("div", "img cell"); var im = el("img"); im.src = photo(ev.photo, 60, 60); im.width = 60; im.height = 60; ic.appendChild(im); li.appendChild(ic);
      li.appendChild(el("div", "cell", "<div class='user_name'>" + ev.title + "</div>" +
        "<div class='quote_description'><strong>" + S("lbl_events_when", "When") + ": </strong>" + ev.when + "</div>" +
        "<div class='quote_description'><strong>" + S("lbl_events_where", "Where") + ": </strong>" + ev.where + "</div>" +
        "<div class='your_rsup'><strong>" + S("lbl_event_table_your_rsvp", "Your RSVP") + ":</strong> " + ev.rsvp + "</div>"));
      tap(li, function () { go("event_description", { event: ev }); });
      ul.appendChild(li);
    });
    lastRow(ul);
  }
  function photoThumb(container, p, set) {
    var ic = el("div", "image_container"); var cr = el("div", "cropper"); var im = el("img"); im.src = photo(p, 160, 120);
    cr.appendChild(im); ic.appendChild(cr); container.appendChild(ic);
    tap(ic, function () { openPhoto(p, set); });
  }
  function bubble(who, text) {
    // In the original CSS, class "left" floats right (your own messages) and "right" floats left (others).
    var p = BY_ID[who]; var side = who === "me" ? "left" : "right";
    var wrap = el("div", "conversation " + side);
    var im = el("div", "image " + side, "<img src='" + avatar(p.name, 50) + "'/>");
    var cloud = el("div", "message_cloud " + side,
      "<b class='tl cb'></b><b class='tr cb'></b><div class='author'>" + p.name + " <span class='at'>" +
      new Date().toTimeString().slice(0, 5) + "</span></div><div class='body'>" + text + "</div><b class='bl cb'></b><b class='br cb'></b>" +
      "<b class='" + (side === "left" ? "arrow_r" : "arrow_l") + " cb'></b>");
    wrap.appendChild(im); wrap.appendChild(cloud);
    var frag = document.createDocumentFragment(); frag.appendChild(wrap); frag.appendChild(el("div", "clear"));
    var holder = el("div"); holder.appendChild(frag); return holder;
  }
  function replyBox(title) {
    var w = el("div", "conversation left reply",
      "<div class='message_cloud left'><b class='tl cb'></b><b class='tr cb'></b><div class='title'>" + title + "</div>" +
      "<div class='message'><div id='reply_box'><textarea></textarea><a href='#' class='button button_middle'>" + S("btn_compose_send", "Send") +
      "</a></div></div><b class='bl cb'></b><b class='br cb'></b><b class='arrow_r cb'></b></div><div class='clear'></div>");
    var ta = w.querySelector("textarea"), btn = w.querySelector("a");
    tap(btn, function () {
      var v = ta.value.trim(); if (!v) { toast(S("alert_inbox_conversation_reply", "Enter message text")); return; }
      w.parentNode.insertBefore(bubble("me", v.replace(/</g, "&lt;")), w); ta.value = "";
    });
    return w;
  }
  function openUser(id) { if (id === "me") goSection("user", { id: "me" }); else go("user", { id: id }); }

  /* ---------------- photo viewer ---------------- */
  var pv = { set: [], i: 0 };
  function openPhoto(p, set) { pv.set = set || [p]; pv.i = Math.max(0, pv.set.indexOf(p)); drawPhoto(); show("photo_view", true); show("buttons_bottom", false); }
  function drawPhoto() {
    var t = $("photo_view_photo_viewer_content");
    t.innerHTML = "<tr><td><img src='" + photo(pv.set[pv.i], 360, 270) + "'/></td></tr>";
    show("photo_view_portrait_title_bar", true); show("photo_view_portrait_controls", true);
    show("photo_view_portrait_title_container", true);
    $("photo_view_portrait_title").textContent = (pv.i + 1) + " of " + pv.set.length;
  }
  tap($("photo_view_portrait_back"), function () { show("photo_view", false); show("buttons_bottom", true); });
  tap($("photo_view_portrait_tags"), function () { toast("No tags in this photo"); });
  tap($("photo_view_portrait_prev"), function () { pv.i = (pv.i + pv.set.length - 1) % pv.set.length; drawPhoto(); });
  tap($("photo_view_portrait_next"), function () { pv.i = (pv.i + 1) % pv.set.length; drawPhoto(); });

  /* ---------------- popups (update status, write on wall, exit) ---------------- */
  function popup(html, wide) {
    var p = $("pop_up_content_row"); p.innerHTML = html;
    $("pop_up_positioner").className = "table_pop_up" + (wide ? "" : " status");
    show("pop_up", true); return p;
  }
  function closePopup() { show("pop_up", false); }
  function statusPopup() {
    var p = popup("<div class='pop_up_title'>" + S("txt_updatestatus_whats_on_your_mind", "What's on your mind?") + "</div>" +
      "<textarea class='update_status_textarea'></textarea><div class='pop_up_button'>" +
      "<a href='#' class='button button_high'>" + S("btn_updatestatus_update", "Update") + "</a>" +
      "<a href='#' class='button button_high light'>" + S("btn_updatestatus_clear", "Clear") + "</a>" +
      "<a href='#' class='button button_high light'>" + S("btn_updatestatus_cancel", "Cancel") + "</a></div>");
    var ta = p.querySelector("textarea"), b = p.querySelectorAll("a");
    tap(b[0], function () { if (ta.value.trim()) { ME.status = ta.value.trim(); ME.time = "เมื่อสักครู่"; } closePopup(); if (current && current.screen === "user") RENDER.user(current.opts); });
    tap(b[1], function () { ta.value = ""; });
    tap(b[2], closePopup);
    ta.focus();
  }
  function wallPopup(target) {
    var p = popup("<div class='pop_up_title'>" + S("txt_writeonwall_write_something", "Write something...") + "</div>" +
      "<textarea class='write_on_wall_textarea'></textarea>" +
      "<div class='pop_up_button'><a href='#' class='button button_wide'>" + S("btn_writeonwall_popup_post", "Post") + "</a></div>" +
      "<div class='pop_up_button'><a href='#' class='button button_wide light'>" + S("btn_writeonwall_popup_cancel", "Cancel") + "</a></div>", true);
    var ta = p.querySelector("textarea"), b = p.querySelectorAll("a");
    tap(b[0], function () { if (ta.value.trim() && target === ME) WALL.unshift({ from: "me", text: ta.value.trim(), time: "เมื่อสักครู่" }); closePopup(); RENDER.user(current.opts); toast("Posted"); });
    tap(b[1], closePopup);
    ta.focus();
  }
  function confirmPopup(text, onYes) {
    var p = popup("<div class='pop_up_title'>Pheuan</div><div class='dialog_text' style='padding:12px'>" + text + "</div>" +
      "<div class='pop_up_button'><a href='#' class='button button_middle'>" + S("btn_yes", "Yes") + "</a>" +
      "<a href='#' class='button button_middle gray'>" + S("btn_no", "No") + "</a></div>", true);
    var b = p.querySelectorAll("a"); tap(b[0], function () { closePopup(); onYes(); }); tap(b[1], closePopup);
  }

  /* ---------------- wiring ---------------- */
  tap($("bottom_button_home"), function () { goSection("home"); });
  tap($("bottom_button_user"), function () { goSection("user", { id: "me" }); });
  tap($("bottom_button_friends"), function () { goSection("friends"); });
  tap($("bottom_button_photos"), function () { goSection("photo_albums"); });
  tap($("bottom_button_inbox_empty"), function () { goSection("inbox"); });
  ["back", "photos_back", "device_photos_back", "inbox_back"].forEach(function (id) { tap($(id), back); });
  ["home_camera_button", "photo_albums_camera_button", "photos_camera_button", "device_photos_camera_button"].forEach(function (id) {
    tap($(id), function () { toast("Camera is not available in this demo"); });
  });
  tap($("inbox_compose_button"), function () { go("compose"); });
  ["home_exit_button", "user_top_button_exit", "friends_exit_button", "photos_exit_button", "inbox_exit_button", "login_exit_button"].forEach(function (id) {
    tap($(id), function () { confirmPopup("Exit Pheuan?", startOver); });
  });
  tap($("user_top_button_log_out"), function () { confirmPopup("Leave Pheuan?", showLogin); });
  tap($("title_about_btn"), function () { show("about", true); });
  tap($("about_back"), function () { show("about", false); });
  $("about_version").textContent = S("lbl_about_version", "Version") + " 1.0";
  document.querySelector("#about .text").innerHTML = "<p style='padding:10px;font-size:18px;color:#333'>Pheuan</p>" +
    "<p style='padding:0 10px;font-size:15px;color:#666'>A click-through sample app in the style of 2010 phone widgets. All people, posts and photos are sample data.</p>";
  tap($("home_notify_inbox"), function () { goSection("inbox"); });
  tap($("home_notify_pokes"), function () { go("pokes"); });
  tap($("home_notify_requests"), function () { go("friend_requests"); });
  tap($("home_notify_close"), function () { show("notifications_container", false); show("notifications_pulldown", true); });
  tap($("notifications_pulldown_btn"), function () { show("notifications_pulldown", false); show("notifications_container", true); });
  // My profile: tapping my details opens "update status". A friend's profile: it slides to Message / Poke / Call.
  tap($("user_data_clicker"), function () {
    if (current && current.opts && current.opts.id && current.opts.id !== "me") { show("me_controls", false); show("friend_controls", true); }
    else statusPopup();
  });
  tap($("friends_controls_back"), function (e) {
    if (e.target.closest(".control_panel")) return;
    show("friend_controls", false); show("me_controls", true);
  });
  tap($("write_on_wall_button"), function () { wallPopup(BY_ID[(current.opts && current.opts.id) || "me"]); });
  tap($("send_message_button"), function () { go("compose", { to: current.opts.id }); });
  tap($("poke_button"), function () { toast("You poked " + BY_ID[current.opts.id].name.split(" ")[0]); });
  tap($("call_button"), function () { toast("Calling " + BY_ID[current.opts.id].name + "…"); });
  $("friends_search_input").addEventListener("input", function () {
    var q = this.value.toLowerCase();
    Array.prototype.forEach.call($("friends_content").children, function (li) {
      if (li.classList.contains("letter")) return;
      li.style.display = li.textContent.toLowerCase().indexOf(q) === -1 ? "none" : "";
    });
  });
  tap($("friends_search_clear_input"), function () { var i = $("friends_search_input"); i.value = ""; i.dispatchEvent(new Event("input")); });
  function updateMailBadge() {
    var n = THREADS.filter(function (t) { return t.unread; }).length;
    $("inbox_mail").querySelector("a").textContent = n; show("inbox_mail", n > 0);
  }
  updateMailBadge();
  tap($("inbox_mail"), function () { goSection("inbox"); });
  // hide pagination / scroller arrows that need the original JS
  ["home_tabs_left", "home_tabs_right", "user_tabs_left", "user_tabs_right", "friends_tabs_left", "friends_tabs_right",
   "inbox_tabs_left", "inbox_tabs_right"].forEach(function (id) { show(id, false); });
  show("photos_pagination_table", false);
  var badSearch = document.querySelector("#inbox_tabs center"); if (badSearch) badSearch.remove();

  /* ---------------- start: splash -> login -> home ---------------- */
  function showLogin() {
    closePopup(); history = []; current = null;
    show("content", false); show("buttons_bottom", false); show("static_loading_screen", false);
    show("login", true); setTop([], ["login_exit_button"]);
  }
  var splashTimer;
  function enterApp() {
    clearTimeout(splashTimer); show("static_loading_screen", false);
    show("login", false); show("content", true); show("buttons_bottom", true);
    goSection("home");
  }
  function startOver() {
    show("content", false); show("buttons_bottom", false); show("login", false); setTop([], []);
    show("static_loading_screen", true);
    clearTimeout(splashTimer); splashTimer = setTimeout(showLogin, 1600);
  }
  tap($("login_login_button"), enterApp);
  startOver();

  /* ---------------- PWA ---------------- */
  // Opened on its own (not inside the desktop phone frame): mark it so wide screens get a centred column.
  if (window.top === window.self) document.documentElement.classList.add("toplevel");
  if ("serviceWorker" in navigator && location.protocol !== "file:" && window.top === window.self) {
    navigator.serviceWorker.register("../sw.js", { scope: "../" }).catch(function () {});
  }
})();
