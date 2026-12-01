/* ============================================================
   OMEU Prototype Kit — Shared Navigation

   Menu data cho sidebar trong prototypes/ pages.
   Sidebar HTML template nằm ở design-system/patterns/sidebar.js.

   Supports 2 depths:
     prototypes/index.html                    (root)
     prototypes/{feature-slug}/page.html      (nested)

   Usage: <script src="../shared-nav.js"></script>  (from feature folder)
          <script src="shared-nav.js"></script>     (from root)
   Requires: sidebar.js loaded trước file này
   ============================================================ */

(function () {
  // -- Menu structure --
  var menu = [
    // HSK 1 — lộ trình 6 tuần theo giáo trình New HSK 1 (2026-11-18). Nhóm con = tuần học (3 bài / tuần);
    // tuần 6 (tổng ôn) không có trang riêng — nằm trong tab "Lộ trình" của mỗi bài.
    // Kiến thức cơ bản — phiên âm (thanh mẫu, vận mẫu, thanh điệu) + mẹo theo bài; nội dung ở hsk1/hsk1-kien-thuc.js
    { group: 'Kiến thức cơ bản', id: 'sub-hsk1-co-ban', items: [
      { label: 'Thanh mẫu (phụ âm đầu)', file: 'hsk1/thanh-mau.html' },
      { label: 'Vận mẫu (vần)', file: 'hsk1/van-mau.html' },
      { label: 'Thanh điệu & biến điệu', file: 'hsk1/thanh-dieu.html' },
      { label: 'Mẹo học theo từng bài', file: 'hsk1/meo-hoc.html' }
    ]},
    { group: 'HSK 1 · Lộ trình 6 tuần', id: 'sub-hsk1', items: [
      { group: 'Tuần 1 · Chào hỏi & làm quen', id: 'sub-hsk1-w1', items: [
        { label: 'Bài 1 · AI小语，你好！', file: 'hsk1/bai-01.html' },
        { label: 'Bài 2 · 我叫李文', file: 'hsk1/bai-02.html' },
        { label: 'Bài 3 · 我是中国人', file: 'hsk1/bai-03.html' }
      ]},
      { group: 'Tuần 2 · Gia đình, ngày tháng', id: 'sub-hsk1-w2', items: [
        { label: 'Bài 4 · 我有两个孩子', file: 'hsk1/bai-04.html' },
        { label: 'Bài 5 · 今天我休息', file: 'hsk1/bai-05.html' },
        { label: 'Bài 6 · 你的手机号是多少？', file: 'hsk1/bai-06.html' }
      ]},
      { group: 'Tuần 3 · Giờ giấc, nơi làm việc', id: 'sub-hsk1-w3', items: [
        { label: 'Bài 7 · 我晚上六点半下班', file: 'hsk1/bai-07.html' },
        { label: 'Bài 8 · 我爸爸也在医院工作', file: 'hsk1/bai-08.html' },
        { label: 'Bài 9 · 我明天上午在学校学习', file: 'hsk1/bai-09.html' }
      ]},
      { group: 'Tuần 4 · Mua sắm, thời tiết', id: 'sub-hsk1-w4', items: [
        { label: 'Bài 10 · 这儿的苹果真便宜！', file: 'hsk1/bai-10.html' },
        { label: 'Bài 11 · 我读大学呢', file: 'hsk1/bai-11.html' },
        { label: 'Bài 12 · 昨天下雪了', file: 'hsk1/bai-12.html' }
      ]},
      { group: 'Tuần 5 · Nhà hàng, du lịch', id: 'sub-hsk1-w5', items: [
        { label: 'Bài 13 · 请给我一杯茶', file: 'hsk1/bai-13.html' },
        { label: 'Bài 14 · 我看了一个电影', file: 'hsk1/bai-14.html' },
        { label: 'Bài 15 · 大兴机场见！', file: 'hsk1/bai-15.html' }
      ]},
      { label: '#Memory', file: 'hsk1/memory.html' }
    ]}
  ];

  // Detect depth: root (prototypes/index.html) vs nested (prototypes/feature/page.html)
  var pathParts = window.location.pathname.split('/');
  var protoIdx = pathParts.indexOf('prototypes');
  var depth = protoIdx >= 0 ? pathParts.length - protoIdx - 2 : 0;

  var isRoot = depth === 0;
  var prefix = isRoot ? '' : '../';
  var corePrefix = isRoot ? '../design-system/core/' : '../../design-system/core/';
  var previewPrefix = isRoot ? '../design-system/preview/' : '../../design-system/preview/';

  // Detect current file for active state
  var currentPath = '';
  if (protoIdx >= 0 && pathParts.length > protoIdx + 1) {
    currentPath = pathParts.slice(protoIdx + 1).join('/');
  }

  // Check if any item in a group matches currentPath
  function groupHasActive(items) {
    return items.some(function (c) {
      if (c.group) return groupHasActive(c.items);
      return c.file === currentPath || (c.activeFiles || []).indexOf(currentPath) >= 0;
    });
  }

  // ── Ghi nhớ nhóm menu người dùng đã mở ────────────────────────
  // Dùng sessionStorage: giữ trong suốt phiên xem, đóng trình duyệt là hết.
  // Bọc try/catch vì cửa sổ ẩn danh hoặc trình duyệt chặn lưu trữ sẽ ném lỗi.
  var NAV_STATE_KEY = 'omeu-nav-groups';

  function navStateAll() {
    try {
      return JSON.parse(sessionStorage.getItem(NAV_STATE_KEY) || '{}');
    } catch (e) {
      return {};
    }
  }

  function navGroupState(id) {
    var all = navStateAll();
    return Object.prototype.hasOwnProperty.call(all, id) ? all[id] : null;
  }

  // Thanh điều hướng bên trái: nhớ người dùng đã thu gọn hay mở ra.
  // Một số trang tự thu gọn nó để lấy chỗ (ví dụ trang Tra cứu có bố cục hai cột).
  // Việc đó chỉ đúng ở lần đầu; người dùng mở lại rồi thì đừng thu gọn nữa.
  var NAV_RAIL_KEY = 'omeu-nav-rail';

  function navRailState() {
    try {
      var v = sessionStorage.getItem(NAV_RAIL_KEY);
      return v === null ? null : v === 'collapsed';
    } catch (e) {
      return null;
    }
  }

  function rememberRailToggle() {
    var sidebar = document.getElementById('sidebar');
    if (!sidebar) return;
    var state = navRailState();
    if (state !== null) sidebar.classList.toggle('collapsed', state);
    sidebar.addEventListener('click', function (e) {
      var trigger = e.target.closest ? e.target.closest('[onclick*="toggleSidebar"]') : null;
      if (!trigger) return;
      try {
        sessionStorage.setItem(NAV_RAIL_KEY, sidebar.classList.contains('collapsed') ? 'collapsed' : 'open');
      } catch (err) {
        /* không lưu được thì thôi */
      }
    });
  }

  // Trang tự thu gọn thanh bên gọi hàm này thay vì tự add class, để nó biết
  // dừng lại khi người dùng đã chọn khác.
  window.OMEU_NAV_RAIL = {
    daCoLuaChonCuaNguoiDung: function () { return navRailState() !== null; }
  };

  function rememberSubmenuToggles() {
    var sidebar = document.getElementById('sidebar');
    if (!sidebar) return;
    // Nghe ở lớp bọc ngoài nên không phụ thuộc thứ tự chạy với toggleSubmenu;
    // dùng pha bọt nổi để đọc trạng thái SAU khi toggleSubmenu đã đổi xong.
    sidebar.addEventListener('click', function (e) {
      var trigger = e.target.closest ? e.target.closest('[onclick*="toggleSubmenu"]') : null;
      if (!trigger) return;
      var m = /toggleSubmenu\(event,\s*'([^']+)'\)/.exec(trigger.getAttribute('onclick') || '');
      if (!m) return;
      var sub = document.getElementById(m[1]);
      if (!sub) return;
      var all = navStateAll();
      all[m[1]] = !sub.classList.contains('collapsed');
      try {
        sessionStorage.setItem(NAV_STATE_KEY, JSON.stringify(all));
      } catch (err) {
        /* không lưu được thì thôi, menu vẫn chạy bình thường trong trang */
      }
    });
  }

  // Render a single menu item
  function renderItem(item, level) {
    if (item.disabled) {
      return '<span class="menu-item disabled" data-level="' + level + '">' +
        '<span class="menu-item-label">' + item.label + '</span></span>';
    }
    var active = item.file === currentPath || (item.activeFiles || []).indexOf(currentPath) >= 0 ? ' active' : '';
    return '<a class="menu-item' + active + '" href="' + prefix + item.file + '" data-level="' + level + '">' +
      '<span class="menu-item-label">' + item.label + '</span></a>';
  }

  // Render a group
  function renderGroup(entry, level) {
    var hasActive = groupHasActive(entry.items);
    // Nhóm chứa trang đang xem thì LUÔN mở - đó là cách người dùng thấy mình đang ở đâu.
    // Ngoài ra tôn trọng lựa chọn của người dùng: họ mở nhóm nào thì nhóm đó mở lại sau
    // khi chuyển trang. Trước đây mọi nhóm bị dựng lại từ đầu mỗi lần tải trang nên
    // người dùng mở ra xem rồi bấm đi đâu đó là mất sạch.
    var isOpen = hasActive || navGroupState(entry.id) === true;
    var collapsed = isOpen ? '' : ' collapsed';
    var chevron = isOpen ? 'expand_less' : 'expand_more';

    var html = '<a class="menu-item" href="#" onclick="toggleSubmenu(event, \'' + entry.id + '\')" data-level="' + level + '">' +
      '<span class="menu-item-label">' + entry.group + '</span>' +
      '<span class="menu-item-chevron"><span class="material-icons-outlined mi-md">' + chevron + '</span></span>' +
      '</a>';
    html += '<div id="' + entry.id + '" class="submenu' + collapsed + '">';
    entry.items.forEach(function (c) {
      if (c.group) {
        html += renderGroup(c, level + 1);
      } else {
        html += renderItem(c, level + 1);
      }
    });
    html += '</div>';
    return html;
  }

  // Build menu HTML
  var menuHTML = '';
  menu.forEach(function (entry) {
    if (entry.group) {
      menuHTML += renderGroup(entry, 1);
    } else {
      var active = entry.file === currentPath ? ' active' : '';
      menuHTML += '<a class="menu-item' + active + '" href="' + prefix + entry.file + '">' +
        '<span class="menu-item-label">' + entry.label + '</span></a>';
    }
  });

  // Render sidebar using pattern
  var sidebar = document.getElementById('sidebar');
  if (sidebar && OMEU_PATTERNS && OMEU_PATTERNS['sidebar']) {
    sidebar.innerHTML = OMEU_PATTERNS['sidebar'].render({
      railIcons: [
        /* Icon "Design System" đã gỡ 2026-11-18 (Builder: không hiển thị design system hub trên giao diện học). */
        { href: prefix + 'index.html', icon: 'home', title: 'Trang chủ', active: true }
      ],
      title: 'Học HSK 1',
      searchPlaceholder: 'Tìm kiếm menu',
      menuHTML: menuHTML
    });
    /* Gắn hành vi cho ô tìm kiếm — `render()` chỉ trả về HTML tĩnh.
       Thiếu dòng này thì ô search là ô trống (dẫm 2026-10-12). */
    OMEU_PATTERNS['sidebar'].mountSearch(sidebar);
  }

  rememberSubmenuToggles();
  rememberRailToggle();
})();
