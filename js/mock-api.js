// ═══════════════════════════════════════════
//  mock-api.js — 静态演示版 API 模拟层
//  拦截所有 /api/* 请求，返回内置演示数据
// ═══════════════════════════════════════════
(function() {
  "use strict";
  if (typeof API === "undefined") return;

  var MOCK_EVENTS = [
    { id:1, name:"100米", category:"track", event_type:"individual", gender_group:"male", max_participants:40, rules:"标准径赛规则", venue:"跑道A区", status:"active", sort_order:1 },
    { id:2, name:"100米", category:"track", event_type:"individual", gender_group:"female", max_participants:40, rules:"标准径赛规则", venue:"跑道A区", status:"active", sort_order:2 },
    { id:3, name:"200米", category:"track", event_type:"individual", gender_group:"male", max_participants:36, rules:"标准径赛规则", venue:"跑道B区", status:"active", sort_order:3 },
    { id:4, name:"200米", category:"track", event_type:"individual", gender_group:"female", max_participants:36, rules:"标准径赛规则", venue:"跑道B区", status:"active", sort_order:4 },
    { id:5, name:"400米", category:"track", event_type:"individual", gender_group:"male", max_participants:30, rules:"标准径赛规则", venue:"跑道环绕区", status:"active", sort_order:5 },
    { id:6, name:"400米", category:"track", event_type:"individual", gender_group:"female", max_participants:30, rules:"标准径赛规则", venue:"跑道环绕区", status:"active", sort_order:6 },
    { id:7, name:"800米", category:"track", event_type:"individual", gender_group:"male", max_participants:24, rules:"标准径赛规则", venue:"跑道环绕区", status:"active", sort_order:7 },
    { id:8, name:"800米", category:"track", event_type:"individual", gender_group:"female", max_participants:24, rules:"标准径赛规则", venue:"跑道环绕区", status:"active", sort_order:8 },
    { id:9, name:"1500米", category:"track", event_type:"individual", gender_group:"male", max_participants:20, rules:"标准径赛规则", venue:"跑道环绕区", status:"active", sort_order:9 },
    { id:10, name:"跳远", category:"field", event_type:"individual", gender_group:"male", max_participants:24, rules:"每人3次跳跃取最佳", venue:"沙池区", status:"active", sort_order:10 },
    { id:11, name:"跳远", category:"field", event_type:"individual", gender_group:"female", max_participants:24, rules:"每人3次跳跃取最佳", venue:"沙池区", status:"active", sort_order:11 },
    { id:12, name:"跳高", category:"field", event_type:"individual", gender_group:"male", max_participants:20, rules:"标准跳高规则", venue:"跳高区", status:"active", sort_order:12 },
    { id:13, name:"跳高", category:"field", event_type:"individual", gender_group:"female", max_participants:20, rules:"标准跳高规则", venue:"跳高区", status:"active", sort_order:13 },
    { id:14, name:"实心球", category:"field", event_type:"individual", gender_group:"male", max_participants:24, rules:"每人3次投掷取最佳", venue:"投掷区A", status:"active", sort_order:14 },
    { id:15, name:"实心球", category:"field", event_type:"individual", gender_group:"female", max_participants:24, rules:"每人3次投掷取最佳", venue:"投掷区A", status:"active", sort_order:15 },
    { id:16, name:"垒球", category:"field", event_type:"individual", gender_group:"male", max_participants:24, rules:"每人3次投掷取最佳", venue:"投掷区B", status:"active", sort_order:16 },
    { id:17, name:"4×100米接力", category:"relay", event_type:"team", gender_group:"male", max_participants:40, rules:"每队4人接力", venue:"跑道A区", status:"active", sort_order:17 },
    { id:18, name:"4×100米接力", category:"relay", event_type:"team", gender_group:"female", max_participants:40, rules:"每队4人接力", venue:"跑道A区", status:"active", sort_order:18 },
    { id:19, name:"拔河", category:"team", event_type:"team", gender_group:"mixed", max_participants:60, rules:"淘汰赛制", venue:"操场中央", status:"active", sort_order:19 },
    { id:20, name:"广播体操", category:"team", event_type:"team", gender_group:"mixed", max_participants:100, rules:"班级集体展示", venue:"操场中央", status:"active", sort_order:20 }
  ];

  var MOCK_MEET_INFO = { id:1, name:"第三十届田径运动会", theme:"SPEED · STRENGTH · HONOR", start_date:"2026-10-22", end_date:"2026-10-24", registration_open:1, site_maintenance:0, logo_url:"" };

  var MOCK_STATS = { total_events:20, total_registrations:1884, completed_schedules:15, awarded_count:628 };

  var MOCK_STUDENTS = [
    { id:101, name:"甘子轩", username:"20250001", email:"20250001@hkms.hktedu.com", role:"student", student_id:"20250001", class_name:"高一(11)班", grade:"高一", gender:"male", sport_group:"D", avatar:"" },
    { id:102, name:"朱嘉诚", username:"20250002", email:"20250002@hkms.hktedu.com", role:"student", student_id:"20250002", class_name:"高一(11)班", grade:"高一", gender:"male", sport_group:"D", avatar:"" },
    { id:103, name:"何政熙", username:"20250003", email:"20250003@hkms.hktedu.com", role:"student", student_id:"20250003", class_name:"高一(11)班", grade:"高一", gender:"male", sport_group:"D", avatar:"" },
    { id:104, name:"吴子琪", username:"20250005", email:"20250005@hkms.hktedu.com", role:"student", student_id:"20250005", class_name:"高一(11)班", grade:"高一", gender:"female", sport_group:"D", avatar:"" },
    { id:105, name:"李靖汐", username:"20250009", email:"20250009@hkms.hktedu.com", role:"student", student_id:"20250009", class_name:"高一(11)班", grade:"高一", gender:"female", sport_group:"D", avatar:"" },
    { id:106, name:"林杰", username:"20250011", email:"20250011@hkms.hktedu.com", role:"student", student_id:"20250011", class_name:"高一(11)班", grade:"高一", gender:"male", sport_group:"D", avatar:"" },
    { id:107, name:"陈宇轩", username:"20250017", email:"20250017@hkms.hktedu.com", role:"student", student_id:"20250017", class_name:"高一(11)班", grade:"高一", gender:"male", sport_group:"D", avatar:"" },
    { id:108, name:"黄子鹏", username:"20250023", email:"20250023@hkms.hktedu.com", role:"student", student_id:"20250023", class_name:"高一(11)班", grade:"高一", gender:"male", sport_group:"D", avatar:"" }
  ];

  var MOCK_ADMIN = { id:1, name:"系统管理员", username:"admin", email:"admin@hkms.hktedu.com", role:"admin", student_id:"", class_name:"", grade:"", gender:"", sport_group:"", avatar:"" };

  var MOCK_ANNOUNCEMENTS = [
    { id:1, title:"第三十届田径运动会报名通知", content:"<p>各位同学：</p><p>第三十届田径运动会将于2026年10月22日至24日举行。请有意参赛的同学于2026年9月30日前完成报名。每个同学最多可报名3个比赛项目。</p><p>报名流程：登录系统 → 个人中心 → 在线报名 → 选择项目并提交</p>", category:"registration", is_pinned:1, publish_time:"2026-09-01 09:00:00", publisher_name:"系统管理员", view_count:528 },
    { id:2, title:"运动会赛事项目一览", content:"<p>本届运动会设有20个比赛项目，涵盖径赛（100米、200米、400米、800米、1500米）、田赛（跳远、跳高、实心球、垒球）、接力（4×100米接力）及集体项目（拔河、广播体操）。</p>", category:"event", is_pinned:1, publish_time:"2026-09-05 10:30:00", publisher_name:"系统管理员", view_count:412 },
    { id:3, title:"比赛规则与注意事项", content:"<p>1. 径赛项目需在赛前15分钟抵达检录处</p><p>2. 田赛项目每人3次试跳/投，取最佳成绩</p><p>3. 接力项目每队4人，以班级为单位</p><p>4. 集体项目请提前30分钟到场热身</p>", category:"event", is_pinned:0, publish_time:"2026-09-10 14:00:00", publisher_name:"系统管理员", view_count:356 },
    { id:4, title:"高一年级报名情况通报", content:"<p>截至今日，高一年级已有186名同学完成报名，报名人次达到512。请尚未报名的同学尽快完成。</p>", category:"registration", is_pinned:0, publish_time:"2026-09-15 08:30:00", publisher_name:"系统管理员", view_count:287 },
    { id:5, title:"紧急通知：检录时间调整", content:"<p>因天气原因，10月23日上午的比赛检录时间统一提前30分钟。请各参赛同学务必留意。</p>", category:"urgent", is_pinned:1, publish_time:"2026-10-20 16:00:00", publisher_name:"系统管理员", view_count:643 }
  ];

  var MOCK_RESULTS = [];
  var perfSamples = ["12.34","12.56","12.78","13.02","13.24","25.10","25.45","25.89","58.20","59.34","2:15.6","2:18.9","4:52.3","5:01.8","5.23m","4.98m","4.75m","1.65m","1.60m","1.55m","10.80m","10.20m","9.65m","45.6m","42.3m","39.8m"];
  var resultIdx = 0;
  for (var eid = 1; eid <= 10; eid++) {
    for (var rank = 1; rank <= 3; rank++) {
      var stu = MOCK_STUDENTS[(eid + rank) % MOCK_STUDENTS.length];
      MOCK_RESULTS.push({
        id: MOCK_RESULTS.length + 1,
        schedule_id: eid,
        user_id: stu.id,
        user_name: stu.name,
        name: stu.name,
        student_id: stu.student_id,
        class_name: stu.class_name,
        grade: stu.grade,
        user_gender: stu.gender,
        user_sport_group: stu.sport_group,
        performance: perfSamples[resultIdx % perfSamples.length],
        rank: rank,
        score: 4 - rank,
        award: rank === 1 ? "一等奖" : rank === 2 ? "二等奖" : "三等奖",
        note: "",
        created_at: "2026-10-22 14:00:00",
        event_name: MOCK_EVENTS[eid - 1].name,
        category: MOCK_EVENTS[eid - 1].category,
        round_name: "决赛"
      });
      resultIdx++;
    }
  }

  var MOCK_SCHEDULES = MOCK_EVENTS.filter(function(e) { return e.id <= 10; }).map(function(ev, i) {
    return {
      id: i + 1,
      event_id: ev.id,
      event_name: ev.name,
      round_name: "决赛",
      start_time: "2026-10-22 " + (8 + Math.floor(i/2)) + ":" + (i%2===0?"00":"30") + ":00",
      end_time: "2026-10-22 " + (9 + Math.floor(i/2)) + ":" + (i%2===0?"00":"30") + ":00",
      venue: ev.venue,
      max_heats: 8,
      status: "published",
      note: ""
    };
  });

  var MOCK_GRADES = [
    { id:1, name:"初一", sort_order:1, classes:[{id:1,grade_id:1,name:"初一(1)班",sort_order:1}] },
    { id:2, name:"初二", sort_order:2, classes:[{id:6,grade_id:2,name:"初二(1)班",sort_order:1}] },
    { id:3, name:"初三", sort_order:3, classes:[{id:11,grade_id:3,name:"初三(1)班",sort_order:1}] },
    { id:4, name:"高一", sort_order:4, classes:[{id:16,grade_id:4,name:"高一(11)班",sort_order:11}] },
    { id:5, name:"高二", sort_order:5, classes:[{id:21,grade_id:5,name:"高二(1)班",sort_order:1}] },
    { id:6, name:"高三", sort_order:6, classes:[{id:26,grade_id:6,name:"高三(1)班",sort_order:1}] }
  ];

  function routeMatch(path, method) {
    method = method || "GET";
    var p = path.replace(/\?.*$/, "");
    var parts = p.split("/").filter(Boolean);

    if (method === "POST" && p === "/auth/login") return "login";
    if (method === "POST" && p === "/auth/register") return "register";
    if (p === "/auth/me") return "authMe";
    if (p === "/auth/captcha") return "captcha";
    if (p === "/public/meet-info") return "meetInfo";
    if (p === "/public/stats/overview") return "stats";
    if (p === "/public/events") return "events";
    if (p === "/public/schedules") return "schedules";
    if (p === "/public/results") return "results";
    if (p === "/public/results/rankings") return "rankings";
    if (p === "/public/announcements") return "announcements";
    if (p.match(/^\/public\/events\/\d+$/)) return "eventDetail";
    if (p.match(/^\/public\/announcements\/\d+$/)) return "announcementDetail";
    if (p === "/public/highlights") return "highlights";
    if (p === "/public/grades") return "grades";
    if (p === "/public/search") return "search";
    if (p === "/public/search/suggest") return "suggest";
    if (p === "/admin/dashboard") return "dashboard";
    if (p === "/student/profile") return "studentProfile";
    if (p === "/student/registrations") return "studentRegs";
    if (p === "/student/results") return "studentResults";
    if (p === "/student/notifications") return "notifications";
    if (p === "/student/friends") return "friends";
    if (p === "/forum/posts") return "forumPosts";
    if (p === "/forum/meta") return "forumMeta";
    if (p === "/teacher/me") return "teacherMe";
    if (p === "/ai/ai-status") return "aiStatus";
    return "unknown";
  }

  function mockResponse(route, data) {
    var d = data || null;
    if (data !== null && d === null) {
      d = data;
    }
    switch (route) {
      case "meetInfo":   return { success:true, data:MOCK_MEET_INFO };
      case "stats":      return { success:true, data:MOCK_STATS };
      case "events":     return { success:true, data:MOCK_EVENTS };
      case "eventDetail":return { success:true, data:{ ...MOCK_EVENTS[0], registration_count:28, approved_count:25, schedules:[] } };
      case "schedules":  return { success:true, data:MOCK_SCHEDULES };
      case "results":    return { success:true, data:MOCK_RESULTS };
      case "rankings":   return { success:true, data:[] };
      case "announcements": return { success:true, data:MOCK_ANNOUNCEMENTS };
      case "announcementDetail": return { success:true, data:MOCK_ANNOUNCEMENTS[0] };
      case "highlights": return { success:true, data:[] };
      case "grades":     return { success:true, data:MOCK_GRADES };
      case "search":     return { success:true, data:{ query:"", type:"all", page:1, limit:12, total:0, total_pages:0, counts:{ users:0, events:20, news:0, announcements:5, results:MOCK_RESULTS.length, highlights:0 }, items:[], sections:{ users:[], events:[], news:[], announcements:[], results:[], highlights:[] } }, meta:{ elapsed_ms:1 } };
      case "suggest":    return { success:true, data:[] };
      case "dashboard":  return { success:true, data:{ total_users:636, total_events:20, total_registrations:1884, total_results:1884, pending_registrations:12, total_announcements:5, total_posts:25, recent_logs:[] } };
      case "studentProfile": return { success:true, data:MOCK_STUDENTS[0] };
      case "studentRegs":    return { success:true, data:[] };
      case "studentResults": return { success:true, data:[] };
      case "notifications":  return { success:true, data:[] };
      case "friends":        return { success:true, data:{ friends:[], incoming:[], outgoing:[], friend_ids:[], pending_received_ids:[], pending_sent_ids:[], groups:[] } };
      case "forumPosts":     return { success:true, data:{ posts:[], total:0, page:1, total_pages:0 } };
      case "forumMeta":      return { success:true, data:{ categories:[{value:"general",label:"综合讨论"},{value:"sports",label:"运动交流"},{value:"race",label:"赛事讨论"}], tags:["运动会","训练","赛后"] } };
      case "teacherMe":      return { success:false, error:"无此权限", status:403 };
      case "aiStatus":       return { success:true, data:{ enabled:false } };
      case "authMe":
        var mockUser = localStorage.getItem("mock_user");
        if (mockUser) {
          return { success:true, data:JSON.parse(mockUser) };
        }
        return { success:false, error:"未登录", status:401 };
      case "captcha":
        return { success:true, data:{ svg:'<svg xmlns="http://www.w3.org/2000/svg" width="150" height="50"><rect width="150" height="50" fill="#f0f0f0"/><text x="30" y="35" font-size="28" fill="#333">DEMO</text></svg>', text:"DEMO" } };
      default:
        return { success:true, data:{} };
    }
  }

  // 拦截 API.request
  var _originalRequest = API.request.bind(API);
  API.request = function(method, path, data, opts) {
    var route = routeMatch(path, method);
    if (method === "POST" && path === "/auth/login") {
      var creds = data || {};
      var loggedIn = null;
      if (creds.email === "admin@hkms.hktedu.com" && creds.password === "admin123") {
        loggedIn = MOCK_ADMIN;
      } else if (creds.email && creds.password === "123456") {
        loggedIn = MOCK_STUDENTS[0];
      }
      if (loggedIn) {
        localStorage.setItem("mock_user", JSON.stringify(loggedIn));
        localStorage.setItem("user", JSON.stringify(loggedIn));
        localStorage.setItem("token", "mock-jwt-token-demo");
        API.token = "mock-jwt-token-demo";
        return Promise.resolve({ success:true, data:{ user:loggedIn, token:"mock-jwt-token-demo" }, message:"登录成功" });
      }
      return Promise.resolve({ success:false, error:"邮箱或密码错误" });
    }
    if (method === "POST" && path === "/auth/register") {
      return Promise.resolve({ success:true, message:"注册成功，等待管理员审批", data:{ id:999 } });
    }
    if (path === "/auth/logout") {
      localStorage.removeItem("mock_user");
      localStorage.removeItem("user");
      localStorage.removeItem("token");
      API.token = "";
      return Promise.resolve({ success:true, message:"已登出" });
    }
    var resp = mockResponse(route, data);
    return Promise.resolve(resp);
  };

  // 静默登录为 admin（演示用）
  if (!localStorage.getItem("mock_user")) {
    localStorage.setItem("mock_user", JSON.stringify(MOCK_ADMIN));
    localStorage.setItem("user", JSON.stringify(MOCK_ADMIN));
    localStorage.setItem("token", "mock-jwt-token-demo");
    API.token = "mock-jwt-token-demo";
  }

  console.log("[FieldGuard Demo] Mock API 已启用 — 共", MOCK_EVENTS.length, "个赛事,", MOCK_RESULTS.length, "条成绩");
})();
