import { IconCircleChevronDownFilled, IconArrowUpRight, IconMenu2, IconX, IconUser, IconLogout, IconSettings, IconBell } from "@tabler/icons-react";
import { useEffect, useState, useRef } from "react";
import { Routespath } from "../lib/routes";
import { useLenis } from "./LenisProvider";
import { Form, Link, useLocation } from "@remix-run/react";
import Button from "./Button";
// import NotificationBox from "./NotificationBox";
import { useAuthService } from "../services/authService";

export default function Header({user, profile, setProfile}) {
  const location = useLocation();
  const isBlogDetailPage = location.pathname.startsWith("/blog/");
  const lenis = useLenis();
  const [openMenu, setOpenMenu] = useState(null);
  const closeTimer = useRef(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  // const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isLogoHovered, setIsLogoHovered] = useState(false);
  const profileMenuRef = useRef(null);

  const isAuthenticated = user;

  const currentPath = location.pathname.replace(/\/+$/, "") || "/";
  const isDropdownActive = (nav) =>
    currentPath === nav.link || Boolean(dropdownActiveLinks[nav.dropdown]?.includes(currentPath));

  const openDropdown = (key) => {
    clearTimeout(closeTimer.current);
    setOpenMenu(key);
  };
  const scheduleClose = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpenMenu(null), 300);
  };
  useEffect(() => () => clearTimeout(closeTimer.current), []);
  useEffect(() => {
    setOpenMenu(null);
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const triggerRefs = useRef({});
  const suppressFocusOpen = useRef(false);
  useEffect(() => {
    if (!openMenu) return;
    const onKeyDown = (event) => {
      if (event.key !== "Escape") return;
      const trigger = triggerRefs.current[openMenu];
      clearTimeout(closeTimer.current);
      setOpenMenu(null);
      if (trigger && trigger !== document.activeElement && trigger.parentElement?.contains(document.activeElement)) {
        suppressFocusOpen.current = true;
        trigger.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [openMenu]);

  const { getProfile } = useAuthService();

  useEffect(() => {
    if (isAuthenticated) {
      fetchProfile()
    }
  },[profile]);

  const fetchProfile = async() => {
    const res = await getProfile({user});
    if (res?.status == 200) {
      const user = res?.data?.data;
      setProfileData(user);
    }
  };
  
  const [profileData, setProfileData] = useState(null);
  
  // Function to check if current route is a protected route
  const isProtectedRoute = () => {
    const protectedRoutes = ['/dashboard'];
    return protectedRoutes.some(route => location.pathname.startsWith(route));
  };

  // Sample notifications data - in a real app, this would come from an API
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "Notification heading",
      message: "Vorem ipsum dolor sit amet, consectetur adipiscing elit.",
      type: "info",
      read: false,
      time: "2 hours ago"
    },
    {
      id: 2,
      title: "Notification heading",
      message: "Forem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis.",
      type: "success",
      read: false,
      time: "Yesterday"
    },
    {
      id: 3,
      title: "Notification heading",
      message: "Vorem ipsum dolor sit amet, consectetur adipiscing elit.",
      type: "error",
      read: true,
      time: "3 days ago"
    },
    {
      id: 3,
      title: "Notification heading",
      message: "Vorem ipsum dolor sit amet, consectetur adipiscing elit.",
      type: "error",
      read: true,
      time: "3 days ago"
    },
  ]);

  // Handle logout
  // const handleLogout = () => {
  //   logout();
  //   navigate("/signin");
  //   setIsProfileMenuOpen(false);
  // };

  // Toggle notification box
  const toggleNotification = () => {
    setIsNotificationOpen(!isNotificationOpen);
    // Close profile menu if open
    if (isProfileMenuOpen) {
      setIsProfileMenuOpen(false);
    }
  };

  // Close notification box
  const closeNotification = () => {
    setIsNotificationOpen(false);
  };

	useEffect(() => {
		// Store the current lenis reference to avoid closure issues
		const currentLenis = lenis?.current;

		if (isMobileMenuOpen) {
			document.body.style.overflow = "hidden";
			if (currentLenis) currentLenis.stop();
		} else {
			document.body.style.overflow = "";
			if (currentLenis) currentLenis.start();
		}

		return () => {
			document.body.style.overflow = "";
			if (currentLenis) currentLenis.start();
		};
	}, [isMobileMenuOpen, lenis]);

  const [openIndices, setOpenIndices] = useState([]);

  const toggleAccordion = (index) => {
    setOpenIndices((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      // Close navigation menus when clicking outside
      if (!event.target.closest(".nav-dropdown")) {
        setOpenMenu(null);
      }

      // Close profile menu when clicking outside
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target) &&
          !event.target.closest(".profile-button")) {
        setIsProfileMenuOpen(false);
      }

      // Close notification box when clicking outside
      // Note: We don't need to check for notification box ref here because
      // the NotificationBox component handles its own click outside logic
      if (!event.target.closest(".notification-bell") &&
          !event.target.closest(".notification-box")) {
        setIsNotificationOpen(false);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  return (
    <>
    <header className="fixed top-0 left-0 w-full z-[80]">
      <div className="max-w-7xl 2xl:max-w-[1600px] m-auto px-2 xl:px-0">
        <div className={`relative p-[12px] rounded-[68px] mt-[12px] xl:mt-[24px] border-[0.5px] border-white/10 ${
          isBlogDetailPage 
            ? "bg-dark-100 shadow-2xl" 
            : "bg-dark-100/40 backdrop-blur-[44px]"
        }`}>
          <div className="flex justify-between items-center">
            <div className="pl-[16px] xl:pl-[44px]">
              <Link 
                to={Routespath.home}
                onMouseEnter={() => setIsLogoHovered(true)}
                onMouseLeave={() => setIsLogoHovered(false)}
                className="transition-all duration-500 ease-in-out flex items-center"
              >
                <img 
                  className="w-[120px] lg:w-[144px] transition-all duration-500 ease-in-out object-contain" 
                  src={isLogoHovered ? "/images/logo_glow.png" : "/images/logo-240.avif"} 
                  alt="Dr. Jerome Joseph - Global Brand Guru and Hall of Fame Speaker" 
                  title="Dr. Jerome Joseph - Global Brand Guru and Hall of Fame Speaker"
                  width={240}
                  height={64}
                  decoding="async"
                  loading="eager"
                  fetchPriority="high"
                />
              </Link>
            </div>
            <nav aria-label="Main navigation" className="hidden xl:flex gap-[18px] items-center whitespace-nowrap">
              {!isAuthenticated || !isProtectedRoute() ? (
                /* Navigation links for non-authenticated users */
                <>
                  <div className="flex gap-3 xl:gap-5">
                    {navItems.map((nav, index) => {
                      if (nav.desktopHidden) return null;
                      if (nav.dropdown) {
                        const isOpen = openMenu === nav.dropdown;
                        const isActive = isDropdownActive(nav);
                        const triggerClass = `nav-item group relative z-10 w-fit cursor-pointer overflow-hidden my-3 text-white hover:opacity-100 ${
                          isOpen || isActive ? "opacity-100" : "opacity-80"
                        }`;
                        const triggerContent = (
                          <>
                            <span className={`relative inline-flex overflow-hidden font-normal text-xs 2xl:!text-[14px] ${isActive ? "!font-medium" : ""}`}>
                              <div className="translate-y-0 skew-y-0 transition ease-in-out duration-500 group-hover:translate-y-[-160%] group-hover:skew-y-6">
                                {nav.name}
                              </div>
                              <div className="absolute translate-y-[164%] skew-y-6 transition ease-in-out duration-500 group-hover:translate-y-0 group-hover:skew-y-0">
                                {nav.name}
                              </div>
                            </span>
                            <span className="ms-2">
                              <IconCircleChevronDownFilled
                                className={`inline leading-none h-[20px] w-[20px] transition ease-in-out duration-500 ${isOpen ? "rotate-180" : ""}`}
                              />
                            </span>
                          </>
                        );
                        return (
                          <div
                            key={`header_desktop_dropdown_${index}`}
                            className="nav-dropdown flex"
                            onMouseEnter={() => openDropdown(nav.dropdown)}
                            onMouseLeave={scheduleClose}
                            onFocus={() => {
                              if (suppressFocusOpen.current) {
                                suppressFocusOpen.current = false;
                                return;
                              }
                              openDropdown(nav.dropdown);
                            }}
                            onBlur={(e) => {
                              if (!e.currentTarget.contains(e.relatedTarget)) scheduleClose();
                            }}
                          >
                            {nav.link ? (
                              <Link
                                ref={(el) => (triggerRefs.current[nav.dropdown] = el)}
                                to={nav.link}
                                prefetch="intent"
                                aria-haspopup="true"
                                aria-expanded={isOpen}
                                aria-controls={`nav-menu-${nav.dropdown}`}
                                onClick={(e) => {
                                  e.preventDefault();
                                  openDropdown(nav.dropdown);
                                }}
                                className={triggerClass}
                              >
                                {triggerContent}
                              </Link>
                            ) : (
                              <button
                                ref={(el) => (triggerRefs.current[nav.dropdown] = el)}
                                type="button"
                                aria-haspopup="true"
                                aria-expanded={isOpen}
                                aria-controls={`nav-menu-${nav.dropdown}`}
                                onClick={() => openDropdown(nav.dropdown)}
                                className={`${triggerClass} flex items-center`}
                              >
                                {triggerContent}
                              </button>
                            )}
                            <div
                              id={`nav-menu-${nav.dropdown}`}
                              className={`absolute left-0 right-0 top-full mt-4 z-20 whitespace-normal rounded-[28px] border-[0.5px] border-white/10 transition-[opacity,transform,visibility] duration-300 ease-in-out before:absolute before:-top-6 before:left-0 before:right-0 before:h-6 before:content-[''] bg-dark-100 shadow-2xl ${isOpen ? "visible opacity-100 translate-y-0" : "invisible opacity-0 translate-y-4 pointer-events-none"}`}
                            >
                              {megaMenus[nav.dropdown] ? (
                                <div className="grid grid-cols-4 gap-3 p-3">
                                  {megaMenus[nav.dropdown].columns.map((column) => (
                                    <div key={column.heading} className="min-w-0 rounded-[20px] bg-white/[0.03] p-4 xl:p-5">
                                      <div className="px-3 pb-3 text-[12px] 2xl:text-[13px] font-medium text-white/50">
                                        {column.heading}
                                      </div>
                                      <ul className="flex flex-col gap-0.5">
                                        {column.links.map((item) => (
                                          <li key={item.link}>
                                            <Link
                                              to={item.link}
                                              prefetch="intent"
                                              aria-current={currentPath === item.link ? "page" : undefined}
                                              className={`group/item flex items-center justify-between gap-3 rounded-[14px] px-3 py-2.5 text-white transition-colors duration-200 ease-in-out hover:bg-white/10 ${
                                                currentPath === item.link ? "bg-white/10" : ""
                                              }`}
                                            >
                                              <span className="min-w-0">
                                                <span className="block text-[14px] 2xl:text-[15px] font-medium leading-snug">{item.title}</span>
                                                <span className="block text-[12px] 2xl:text-[13px] leading-snug text-white/50 group-hover/item:text-white/70">{item.desc}</span>
                                              </span>
                                              <IconArrowUpRight
                                                aria-hidden="true"
                                                className="h-4 w-4 shrink-0 text-white/0 transition-colors duration-200 group-hover/item:text-white/70"
                                              />
                                            </Link>
                                          </li>
                                        ))}
                                      </ul>
                                    </div>
                                  ))}
                                </div>
                              ) : (
                                <div className="grid gap-6 grid-cols-4 p-6">
                                  {(cardMenus[nav.dropdown] || []).map((item) => (
                                    <Link to={item.link} className="p-6 py-5 bg-white/10 hover:bg-white/20 transition-all duration-300 ease-in-out text-white rounded-[16px]" key={item.title}>
                                      {item.icon}
                                      <div className="text-md font-semibold mt-[12px] uppercase">{item.title}</div>
                                    </Link>
                                  ))}
                                </div>
                              )}
                            </div>
                          </div>
                        )
                      } else {
                        return (
                          <Link
                            key={`header_desktop1_${index}`}
                            to={nav.link}
                            className={`nav-item group relative z-10 w-fit cursor-pointer overflow-hidden my-3  text-white hover:opacity-100 ${
                              location.pathname == nav.link ? "!opacity-100" : "opacity-80"
                            }`}
                          >
                            <span className={`relative inline-flex overflow-hidden font-normal text-xs 2xl:!text-[14px] ${location.pathname == nav.link ? "!font-medium" : ""}`}>
                              <div className="translate-y-0 skew-y-0 transition ease-in-out duration-500 group-hover:translate-y-[-160%] group-hover:skew-y-6">
                                {nav.name}
                              </div>
                              <div className="absolute translate-y-[164%] skew-y-6 transition ease-in-out duration-500 group-hover:translate-y-0 group-hover:skew-y-0">
                                {nav.name}
                              </div>
                            </span>
                          </Link>
                        )
                      }
                    })}

                    {/* Add Contact Us to nav items only when on Online Academy route */}
                    {location.pathname === Routespath.onlineacademy && (
                      <Link
                        key="header_desktop_contact"
                        to={Routespath.contact}
                        className="nav-item group relative z-10 w-fit cursor-pointer overflow-hidden my-3 text-white hover:opacity-100 opacity-80"
                      >
                        <span className="relative inline-flex overflow-hidden font-normal text-xs 2xl:!text-[14px]">
                          <div className="translate-y-0 skew-y-0 transition ease-in-out duration-500 group-hover:translate-y-[-160%] group-hover:skew-y-6">
                            Contact Us
                          </div>
                          <div className="absolute translate-y-[164%] skew-y-6 transition ease-in-out duration-500 group-hover:translate-y-0 group-hover:skew-y-0">
                            Contact Us
                          </div>
                        </span>
                      </Link>
                    )}
                  </div>

                  {/* Change Contact Us button to Sign In when on Online Academy route */}
                  {location.pathname === Routespath.onlineacademy ? (
                    <Link to={`${Routespath.dashboard}`} prefetch="intent" >
                      {isAuthenticated ? (
                        <Button text="Dashboard" size="small" />
                      ) : (
                        <Button text="Sign In" size="small" />
                      )}
                    </Link>
                  ) : (
                    <Link to={`${Routespath.contact}`} prefetch="intent" >
                      <Button text="Contact us" size={`${location.pathname == Routespath.contact ? "smallin" : "small"}`} />
                    </Link>
                  )}
                </>
              ) : (
                /* User profile for authenticated users */
                <div className="flex items-center gap-4">
                  {/* Notification bell */}
                  {/* <div className="relative">
                    <button
                      className="notification-bell relative p-2 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors"
                      onClick={toggleNotification}
                    >
                      <IconBell size={20} />
                      {notifications.some(n => !n.read) && (
                        <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                      )}
                    </button>

                    <NotificationBox
                      isOpen={isNotificationOpen}
                      onClose={closeNotification}
                      notifications={notifications}
                      position="right"
                    />
                  </div> */}

                  {/* User profile dropdown */}
                  <div className="relative">
                    <button
                      className="profile-button flex items-center gap-2 py-2 px-2 rounded-full bg-white/10 hover:bg-white/15 transition-colors"
                      onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                    >
                      {profileData?.profilePhoto ? (
                        <img
                          src={`${profileData?.profilePhoto}`}
                          alt="User Profile"
                          title="User Profile"
                          referrerPolicy="no-referrer"
                          className="rounded-full h-8 w-8 object-cover border border-gray-200"
                        />
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-[#71A3EE] flex items-center justify-center text-white font-medium text-xl">
                          {profileData?.name?.charAt(0) || user?.name?.charAt(0) || 'U'}
                        </div>
                      )}
                      {/* <div className="w-8 h-8 rounded-full bg-[#71A3EE] flex items-center justify-center text-white font-medium">
                        {profileData?.name?.charAt(0) || 'U'}
                      </div> */}
                      <div className="text-left">
                        <div className="text-sm font-medium text-white truncate max-w-[100px]">
                          {profileData?.name || user?.name ||'User'}
                        </div>
                        {/* <div className="text-xs text-white/60 capitalize">
                          {user?.role || 'user'}
                        </div> */}
                      </div>
                      <IconCircleChevronDownFilled
                        size={16}
                        className={`text-white/60 transition-transform duration-300 ${isProfileMenuOpen ? 'rotate-180' : ''}`}
                      />
                    </button>

                    {/* Profile dropdown menu */}
                    {isProfileMenuOpen && (
                      <div
                        ref={profileMenuRef}
                        className="absolute right-0 mt-2 w-48 rounded-md shadow-lg bg-white border border-gray-100 overflow-hidden z-50"
                      >
                        <div className="py-1">
                          {/* <Link
                            to="/dashboard"
                            className="flex items-center gap-2 px-4 py-2 text-sm text-gray-800 hover:bg-gray-50"
                          >
                            <IconUser size={16} className="text-gray-600" />
                            Dashboard
                          </Link> */}
                          <Link
                            to="/dashboard?page=settings"
                            className="flex items-center gap-2 px-4 py-2 text-sm text-gray-800 hover:bg-gray-50"
                          >
                            <IconSettings size={16} className="text-gray-600" />
                            Settings
                          </Link>
                          <Form method="post" action="/logout">
                            <button
                              className="flex items-center gap-2 px-4 py-2 text-sm text-red-500 hover:bg-gray-50 w-full text-left"
                            >
                              <IconLogout size={16} />
                              Logout
                            </button>
                          </Form>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </nav>
            <div className="block xl:hidden">
              <button
                className="p-3 rounded-full bg-white text-black cursor-pointer"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={isMobileMenuOpen}
              >
                {isMobileMenuOpen ? (
                  <IconX className="leading-none text-sm h-5 w-5" />
                ) : (
                  <IconMenu2 className="leading-none text-sm h-5 w-5" />
                )}
              </button>
            </div>
          </div>
        </div>

      </div>
    </header>
        <div
          id="mobile-menu"
          className={`xl:hidden fixed top-0 left-0 w-full h-full z-[70] bg-dark-100/60 backdrop-blur-[8px] transition-[transform,visibility] duration-300 ease-out ${
            isMobileMenuOpen ? "translate-x-0 visible" : "translate-x-full invisible"
          }`}
        >
          <div className="absolute top-0 left-0 z-20 w-full h-full text-white">
            <div className="pt-[96px] pb-[16px] container flex flex-col justify-between w-full h-full overflow-auto" data-lenis-prevent>
              {!isAuthenticated || !isProtectedRoute() ? (
                /* Navigation for non-authenticated users */
                <>
                  <nav aria-label="Main navigation">
                    {navItems.map((nav, index) => {
                      if (nav.dropdown) {
                        const isExpanded = openIndices.includes(nav.dropdown);
                        const panelId = `mobile-nav-${nav.dropdown}`;
                        const columns = megaMenus[nav.dropdown]?.columns;
                        return (
                          <div key={`header_mobile2_${index}`} className="opacity-80 text-[14px] leading-[28px] py-[12px] border-b-2 border-b-white/10">
                            <div className="w-full flex justify-between items-center gap-3">
                              {!nav.link ? (
                                <button
                                  type="button"
                                  onClick={() => toggleAccordion(nav.dropdown)}
                                  aria-expanded={isExpanded}
                                  aria-controls={panelId}
                                  className="flex-1 text-left"
                                >
                                  {nav.name}
                                </button>
                              ) : (
                                <Link
                                  to={nav.link}
                                  prefetch="intent"
                                  className="flex-1"
                                  onClick={columns ? (e) => {
                                    e.preventDefault();
                                    toggleAccordion(nav.dropdown);
                                  } : undefined}
                                >
                                  {nav.name}
                                </Link>
                              )}
                              <button
                                type="button"
                                onClick={() => toggleAccordion(nav.dropdown)}
                                aria-expanded={isExpanded}
                                aria-controls={panelId}
                                aria-label={`Toggle ${nav.name} menu`}
                              >
                                <IconCircleChevronDownFilled size={20} className={`transition-transform duration-300 ${isExpanded ? "rotate-180" : "rotate-0"}`} />
                              </button>
                            </div>
                            <div
                              id={panelId}
                              className={`grid transition-[grid-template-rows,visibility] duration-300 ease-in-out ${isExpanded ? "grid-rows-[1fr] visible" : "grid-rows-[0fr] invisible"}`}
                            >
                              {columns && (
                                <div className="overflow-hidden">
                                  {columns.map((column) => (
                                    <div key={column.heading} className="ps-6 pt-3">
                                      <div className="text-[12px] leading-[20px] text-white/50 font-medium">
                                        {column.heading}
                                      </div>
                                      {column.links.map((item) => (
                                        <div key={item.link} className="py-[4px]">
                                          <Link to={item.link} prefetch="intent">
                                            {item.title}<span className="sr-only">: {item.desc}</span>
                                          </Link>
                                        </div>
                                      ))}
                                    </div>
                                  ))}
                                </div>
                              )}
                              {cardMenus[nav.dropdown] && (
                                <div className="overflow-hidden pt-1">
                                  {cardMenus[nav.dropdown].map((item, index)=>(
                                    <div key={`hub_${index}`} className="py-[6px] capitalize ps-6">
                                      <Link to={item.link} prefetch="intent">
                                        {item.title}
                                      </Link>
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                          </div>
                        )
                      } else {
                        return (
                          <div key={`header_mobile1_${index}`} className="opacity-80 text-[14px] leading-[28px] py-[12px] border-b-2 border-b-white/10 capitalize">
                              <Link to={nav.link} prefetch="intent">
                                {nav.name}
                              </Link>
                          </div>
                        )
                      }
                    })}

                    {/* Add Contact Us to mobile nav items only when on Online Academy route */}
                    {/* {location.pathname === Routespath.onlineacademy && (
                      <div key="header_mobile_contact" className="opacity-80 text-[14px] leading-[28px] py-[12px] border-b-2 border-b-white/10 capitalize">
                        <Link to={Routespath.contact} prefetch="intent">
                          Contact Us
                        </Link>
                      </div>
                    )} */}
                    <div className="flex items-center gap-6 pt-6 pb-2">
                      <a target="_blank" rel="noreferrer" href="https://www.instagram.com/jeromebrandguy/" aria-label="Dr Jerome Joseph on Instagram">
                        <img
                            src="/svg/insta.svg"
                            alt="Dr. Jerome Joseph Instagram"
                            title="Follow Dr. Jerome Joseph on Instagram"
                            className="opacity-80"
                            style={{ width: "24px", height: "24px" }}
                        />
                      </a>
                      <a target="_blank" rel="noreferrer" href="https://www.tiktok.com/@drjeromejoseph" aria-label="Dr Jerome Joseph on TikTok">
                        <img
                          src="/svg/tiktok.svg"
                          alt="Dr. Jerome Joseph TikTok"
                          title="Follow Dr. Jerome Joseph on TikTok"
                          className="opacity-80"
                          style={{ width: "24px", height: "24px" }}
                        />
                      </a>
                      <a target="_blank" rel="noreferrer" href="https://www.linkedin.com/in/jeromebrandguru" aria-label="Dr Jerome Joseph on LinkedIn">
                        <img
                          src="/svg/linkedin.svg"
                          alt="Dr. Jerome Joseph LinkedIn"
                          title="Follow Dr. Jerome Joseph on LinkedIn"
                          className="opacity-80"
                          style={{ width: "24px", height: "24px" }}
                        />
                      </a>
                      <a target="_blank" rel="noreferrer" href="https://www.facebook.com/jeromejoseph" aria-label="Dr Jerome Joseph on Facebook">
                        <img
                          src="/svg/facebook.svg"
                          alt="Dr. Jerome Joseph Facebook"
                          title="Follow Dr. Jerome Joseph on Facebook"
                          className="opacity-80"
                          style={{ width: "24px", height: "24px" }}
                        />
                      </a>
                    </div>
                  </nav>
                  <div className="flex gap-6 items-center pt-6 pb-2 relative z-[100]">
                    {/* Change Contact Us button to Sign In when on Online Academy route */}
                    {location.pathname === Routespath.onlineacademy ? (
                      <Link to={`${Routespath.signin}`} prefetch="intent">
                        <Button text="Sign In" size="small" />
                      </Link>
                    ) : (
                      <Link to={`${Routespath.contact}`} prefetch="intent">
                        <Button text="Contact us" size="small" />
                      </Link>
                    )}
                  </div>
                </>
              ) : (
                /* User profile for authenticated users */
                <>
                  <div>
                    {/* User profile info */}
                    <div className="flex items-center gap-3 mb-6 p-4 bg-white/5 rounded-lg">
                      {profileData?.profilePhoto ? (
                        <img
                          src={`${profileData?.profilePhoto}`}
                          alt="User Profile"
                          title="User Profile"
                          referrerPolicy="no-referrer"
                          className="rounded-full h-12 w-12 object-cover border border-gray-200"
                        />
                      ) : (
                        <div className="w-12 h-12 rounded-full bg-[#71A3EE] flex items-center justify-center text-white font-medium text-xl">
                          {profileData?.name?.charAt(0) || user?.name?.charAt(0) || 'U'}
                        </div>
                      )}
                      <div>
                        <div className="text-white font-medium">{profileData?.name || user?.name || 'User'}</div>
                        <div className="text-white/60 text-sm">{profileData?.email || user?.email || 'user@example.com'}</div>
                      </div>
                    </div>

                    {/* Navigation links */}
                    <div className="opacity-80 text-[14px] leading-[28px] py-[12px] border-b-2 border-b-white/10">
                      {/* <Link to="/dashboard" className="flex items-center gap-2">
                        <IconUser size={18} />
                        Dashboard
                      </Link> */}
                    </div>
                    <div className="opacity-80 text-[14px] leading-[28px] py-[12px] border-b-2 border-b-white/10">
                      <a href="/dashboard?page=settings" className="flex items-center gap-2">
                        <IconSettings size={18} />
                        Profile Settings
                      </a>
                    </div>
                    {/* <div className="opacity-80 text-[14px] leading-[28px] py-[12px] border-b-2 border-b-white/10">
                      <button
                        className="flex items-center gap-2 w-full text-left"
                        onClick={toggleNotification}
                      >
                        <IconBell size={18} />
                        Notifications
                        {notifications.some(n => !n.read) && (
                          <span className="ml-2 w-2 h-2 bg-red-500 rounded-full"></span>
                        )}
                      </button>
                    </div> */}
                  </div>

                  {/* Logout button */}
                  <Form method="post" action="/logout" className="pt-6 pb-2">
                    <button
                      className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-colors"
                    >
                      <IconLogout size={18} />
                      Logout
                    </button>
                  </Form>
                </>
              )}
            </div>
          </div>

          <div className="absolute bottom-0 right-0 z-10 w-full h-full">
            <img src="/svg/mobile_menu.svg" className="w-full h-full" alt="Mobile Menu Background" title="Mobile Menu Background" />
          </div>
        </div>
  </>
  )
}

const navItems = [
  {
    name: "About Dr. Jerome Joseph",
    link: Routespath.about,
  },
  {
    name: "Meet Dr. Jerome AI",
    link: Routespath.ai,
  },
  {
    name: "Expertise",
    link: Routespath.keynotes,
    dropdown: "expertise",
  },
  {
    name: "Speaking & Training",
    dropdown: "programmes",
  },
  {
    name: "Knowledge hub",
    link: Routespath.blogs,
    dropdown: "knowledge",
  },
  {
    name: "Online Academy",
    link: Routespath.onlineacademy,
  },
  {
    name: "Meeting Planner",
    link: Routespath.meeting,
  },
  {
    name: "Contact Us",
    link: Routespath.contact,
    desktopHidden: true,
  }
];

const knowledgeHubItems = [
  {
    title:"Books",
    icon: <img src="/svg/books.svg" alt="Dr. Jerome Joseph Branding Books" title="Dr. Jerome Joseph Branding Books" className="w-10 h-10" />,
    link: Routespath.books
  },
  {
    title:"Blogs",
    icon: <img src="/svg/masterclass.svg" alt="Dr. Jerome Joseph Branding Blogs" title="Dr. Jerome Joseph Branding Blogs" className="w-10 h-10" />,
    link: Routespath.blogs
  },
  {
    title:"Podcasts",
    icon: <img src="/svg/lsicon_microphone-filled.svg" alt="Dr. Jerome Joseph Podcasts" title="Dr. Jerome Joseph Podcasts" className="w-10 h-10" />,
    link: Routespath.podcasts
  },
  {
    title:"Videos",
    icon: <img src="/svg/vlogs.svg" alt="Dr. Jerome Joseph Branding Videos" title="Dr. Jerome Joseph Branding Videos" className="w-10 h-10" />,
    link: Routespath.vlogs
  },
]

const expertiseItems = [
  {
    title:"Keynotes",
    icon: <img src="/svg/lsicon_microphone-filled.svg" alt="Dr. Jerome Joseph Keynote Speaking" title="Dr. Jerome Joseph Keynote Speaking" className="w-10 h-10" />,
    link: Routespath.keynotes
  },
  {
    title:"Masterclasses",
    icon: <img src="/svg/masterclass.svg" alt="Dr. Jerome Joseph Corporate Training" title="Dr. Jerome Joseph Corporate Training" className="w-10 h-10" />,
    link: Routespath.corporateTraining
  },
  {
    title:"Personal brand coaching",
    icon: <img src="/svg/personal_brand.svg" alt="Dr. Jerome Joseph Personal Brand Coaching" title="Dr. Jerome Joseph Personal Brand Coaching" className="w-10 h-10" />,
    link: Routespath.personalbrandcoaching
  },
  {
    title:"Strategic advisory",
    icon: <img src="/svg/strategic_advisory.svg" alt="Dr. Jerome Joseph Strategic Advisory" title="Dr. Jerome Joseph Strategic Advisory" className="w-10 h-10" />,
    link: Routespath.strategicadvisory
  },
]

// The Speaking & Training menu. The column heading carries the category, so each link shows a
// short word; the line under it says in full what the page is (and is part of the link text).
const speakingTrainingMenu = {
  columns: [
    {
      heading: "Keynotes by topic",
      links: [
        { title: "AI", desc: "AI keynote speaker for conferences and leadership events", link: "/ai-keynote-speaker-asia" },
        { title: "Leadership", desc: "Leadership keynote speaker for future-ready teams", link: "/leadership-keynote-speaker" },
        { title: "Internal Branding", desc: "Internal branding and culture speaker", link: "/internal-branding-speaker" },
        { title: "Banking & Insurance", desc: "AI speaker for financial services", link: "/ai-speaker-for-financial-services" },
      ],
    },
    {
      heading: "Keynotes by region",
      links: [
        { title: "Singapore", desc: "AI keynote speaker in Singapore", link: "/ai-keynote-speaker-singapore" },
        { title: "Asia", desc: "Keynote speaker across Asia", link: "/best-keynote-speaker-asia" },
        { title: "Malaysia", desc: "Keynote speaker in Malaysia", link: "/best-keynote-speaker-in-malaysia" },
        { title: "Dubai", desc: "Keynote speaker in Dubai and the UAE", link: "/keynote-speaker-dubai" },
      ],
    },
    {
      heading: "Training programmes",
      links: [
        { title: "AI Training", desc: "AI training for leaders and teams", link: "/ai-training" },
        { title: "Sales Training", desc: "Corporate sales training programmes", link: "/sales-training" },
        { title: "Corporate Training", desc: "Corporate training in Singapore", link: "/corporate-training-singapore" },
      ],
    },
    {
      heading: "Training for your team",
      links: [
        { title: "Singapore Sales Teams", desc: "Sales training in Singapore", link: "/sales-training-singapore" },
        { title: "Banking & Insurance", desc: "Sales training for financial services", link: "/sales-training-for-financial-services" },
        { title: "Insurance Agents", desc: "AI training for insurance agents", link: "/ai-training-for-insurance-agents" },
      ],
    },
  ],
}

// Dropdowns shown as grouped text links
const megaMenus = {
  programmes: speakingTrainingMenu,
}

// Dropdowns shown as four icon cards
const cardMenus = {
  expertise: expertiseItems,
  knowledge: knowledgeHubItems,
}

const columnLinks = (menu) => menu.columns.flatMap((column) => column.links.map((item) => item.link))

// Pages that highlight each dropdown's top-level item
const dropdownActiveLinks = {
  expertise: expertiseItems.map((item) => item.link),
  programmes: columnLinks(speakingTrainingMenu),
}
