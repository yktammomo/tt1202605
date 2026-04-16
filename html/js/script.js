jQuery(function ($) {
  // WordPress 化時: jQuery はテーマで enqueue される前提

  var topBtn = $(".pagetop");
  if (topBtn.length) {
    topBtn.hide();
    $(window).on("scroll", function () {
      if ($(this).scrollTop() > 70) {
        topBtn.fadeIn();
      } else {
        topBtn.fadeOut();
      }
    });
    topBtn.on("click", function () {
      $("body,html").animate({ scrollTop: 0 }, 300, "swing");
      return false;
    });
  }

  // ドロワー（HPdata 準拠）
  $("#MenuButton").on("click", function () {
    var $btn = $(this);
    var $ham = $(".js-hamburger");
    var $nav = $(".sp-nav");
    var expanded = $ham.hasClass("is-open");

    if (expanded) {
      $ham.removeClass("is-open");
      $nav.removeClass("is-open").fadeOut(200);
      $btn.attr("aria-expanded", "false");
      $(".body").removeClass("active");
    } else {
      $ham.addClass("is-open");
      $nav.addClass("is-open").fadeIn(200);
      $btn.attr("aria-expanded", "true");
      $(".body").addClass("active");
    }
  });

  $(".sp-accordion__list a").on("click", function () {
    $(".js-hamburger").removeClass("is-open");
    $(".sp-nav").removeClass("is-open").fadeOut(200);
    $("#MenuButton").attr("aria-expanded", "false");
    $(".body").removeClass("active");
  });

  $(".sp-nav__item").hover(
    function () {
      $(".sp-accordion__unit:not(:animated)", this).slideDown(500);
    },
    function () {
      $(".sp-accordion__unit", this).slideUp();
    }
  );

  $(document).on("click", 'a[href*="#"]', function () {
    var time = 400;
    var headerH = $("header").innerHeight() || 0;
    var target = $(this.hash);
    if (!target.length) return;
    var targetY = target.offset().top - headerH;
    $("html,body").animate({ scrollTop: targetY }, time, "swing");
    return false;
  });

  var $filter = $(".filter-list [data-filter]");
  if ($filter.length) {
    var $item = $(".filter-item [data-item]");
    $filter.on("click", function (e) {
      e.preventDefault();
      var $this = $(this);
      $filter.removeClass("is_active");
      $this.addClass("is_active");
      var filterVal = $this.attr("data-filter");
      if (filterVal === "all") {
        $item.removeClass("is_active").fadeOut().promise().done(function () {
          $item.addClass("is_active").fadeIn();
        });
      } else {
        $item.removeClass("is_active").fadeOut().promise().done(function () {
          $item.filter('[data-item="' + filterVal + '"]').addClass("is_active").fadeIn();
        });
      }
    });
  }

  $(window).on("scroll", function () {
    var windowHeight = $(window).height();
    var scroll = $(window).scrollTop();
    $(".fadein").each(function () {
      var targetPos = $(this).offset().top;
      if (scroll > targetPos - windowHeight + 100) {
        $(this).addClass("js-fadein");
      }
    });
  });
});
