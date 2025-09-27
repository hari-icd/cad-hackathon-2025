import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className=" max-h-dvh overflow-hidden flex" data-name="Home Default - Full" data-node-id="186:3265">
      {/* Navigation Sidebar - Desktop Only */}
      <nav className="hidden lg:flex flex-col w-[56px] bg-white border-r border-gray-200 min-h-screen" data-name="New_Platform Navigation" data-node-id="186:3302" role="navigation" aria-label="Main navigation">
        <div className="flex flex-col h-full items-center justify-between py-4">
          {/* Navigation Header */}
          <div className="flex flex-col gap-2 items-center">
            <button 
              className="w-8 h-8 bg-gray-200 rounded flex items-center justify-center mb-4 hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-[#371b97] focus:ring-offset-2 transition-colors duration-200"
              aria-label="User profile"
            >
              <span className="text-xs text-gray-500">U</span>
            </button>
            
            {/* Workspace Section */}
            <div className="flex flex-col items-center gap-2">
              <Link 
                href="/workspace" 
                className="w-10 h-10 bg-[#371b97] rounded-lg flex items-center justify-center hover:bg-[#2a1470] focus:outline-none focus:ring-2 focus:ring-[#371b97] focus:ring-offset-2 transition-colors duration-200"
                aria-label="Go to workspace"
              >
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </Link>
              <div className="w-8 h-1 bg-gray-200 rounded" aria-hidden="true"></div>
            </div>
            
            {/* Navigation Menu Items */}
            <div className="flex flex-col gap-2 items-center" role="menubar">
              {/* AI Agent - Active */}
              <Link 
                href="/ai-agent" 
                className="w-10 h-10 bg-[#f3f3ff] rounded-lg flex items-center justify-center hover:bg-[#e8e6ff] focus:outline-none focus:ring-2 focus:ring-[#5c37eb] focus:ring-offset-2 transition-colors duration-200"
                aria-label="AI Agent (current page)"
                aria-current="page"
              >
                <svg className="w-5 h-5 text-[#5c37eb]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </Link>
              
              {/* Other menu items */}
              {[
                { icon: "M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10", label: "Dashboard", url: "/dashboard" },
                { icon: "M13 10V3L4 14h7v7l9-11h-7z", label: "Analytics", url: "/analytics" },
                { icon: "M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4", label: "Reports", url: "/reports" },
                { icon: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z", label: "Documents", url: "/documents" },
                { icon: "M12 6v6m0 0v6m0-6h6m-6 0H6", label: "Create new", url: "/create" }
              ].map((item, index) => (
                <Link 
                  key={index} 
                  href={item.url}
                  className="w-10 h-10 rounded-lg flex items-center justify-center hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-[#371b97] focus:ring-offset-2 transition-colors duration-200"
                  aria-label={item.label}
                >
                  <svg className="w-5 h-5 text-[#667085]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                  </svg>
                </Link>
              ))}
            </div>
          </div>
          
          {/* Footer Section */}
          <div className="flex flex-col gap-2 items-center">
            {[
              { icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z", label: "Security", url: "/security" },
              { icon: "M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10", label: "Settings", url: "/settings" },
              { icon: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z", label: "Help", url: "/help" },
              { icon: "M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z", label: "Support", url: "/support" },
              { icon: "M15 17h5l-5 5v-5zM4.828 7l2.586 2.586a2 2 0 002.828 0L12.828 7H4.828zM4 7h8.828L10.242 4.414a2 2 0 00-2.828 0L4 7z", label: "Logout", url: "/logout" }
            ].map((item, index) => (
              <Link 
                key={index} 
                href={item.url}
                className="w-10 h-10 rounded-lg flex items-center justify-center hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-[#371b97] focus:ring-offset-2 transition-colors duration-200"
                aria-label={item.label}
              >
                <svg className="w-5 h-5 text-[#667085]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                </svg>
              </Link>
            ))}
            
            {/* User Avatar */}
            <button 
              className="w-8 h-8 bg-[#f3f3ff] rounded-full flex items-center justify-center border border-[#eae9fe] mt-4 hover:bg-[#e8e6ff] focus:outline-none focus:ring-2 focus:ring-[#705af8] focus:ring-offset-2 transition-colors duration-200"
              aria-label="User profile menu"
            >
              <span className="text-[#705af8] text-sm font-semibold">A</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col relative">
        {/* Mobile Navigation Menu */}
        <div className="lg:hidden fixed top-4 right-4 z-50">
          <button 
            className="bg-[#371b97] text-white p-3 rounded-lg shadow-lg hover:bg-[#2a1470] focus:outline-none focus:ring-2 focus:ring-[#371b97] focus:ring-offset-2 transition-colors duration-200 min-h-[44px] min-w-[44px]"
            aria-label="Open navigation menu"
            aria-expanded="false"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile Navigation Overlay - Hidden by default */}
        <div className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40 hidden" id="mobile-menu-overlay">
          <nav className="fixed right-0 top-0 h-full w-80 bg-white shadow-xl transform translate-x-full transition-transform duration-300" id="mobile-menu">
            <div className="flex flex-col h-full p-6">
              {/* Mobile Menu Header */}
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-xl font-semibold text-[#344054]">Menu</h2>
                <button 
                  className="p-2 hover:bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#371b97] focus:ring-offset-2"
                  aria-label="Close navigation menu"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              
              {/* Mobile Menu Items */}
              <div className="flex flex-col space-y-4">
                {[
                  { label: "AI Agent", url: "/ai-agent", active: true },
                  { label: "Dashboard", url: "/dashboard" },
                  { label: "Analytics", url: "/analytics" },
                  { label: "Reports", url: "/reports" },
                  { label: "Documents", url: "/documents" },
                  { label: "Create New", url: "/create" }
                ].map((item, index) => (
                  <Link
                    key={index}
                    href={item.url}
                    className={`flex items-center px-4 py-3 rounded-lg text-[#344054] hover:bg-[#f3f3ff] focus:outline-none focus:ring-2 focus:ring-[#371b97] focus:ring-offset-2 transition-colors duration-200 min-h-[44px] ${
                      item.active ? 'bg-[#f3f3ff] text-[#5c37eb]' : ''
                    }`}
                    aria-current={item.active ? 'page' : undefined}
                  >
                    <span className="font-medium">{item.label}</span>
                  </Link>
                ))}
              </div>
              
              {/* Mobile Menu Footer */}
              <div className="mt-auto pt-6 border-t border-gray-200">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-[#f3f3ff] rounded-full flex items-center justify-center border border-[#eae9fe]">
                    <span className="text-[#705af8] text-sm font-semibold">A</span>
                  </div>
                  <div>
                    <p className="font-medium text-[#344054]">User Account</p>
                    <p className="text-sm text-gray-500">user@example.com</p>
                  </div>
                </div>
                <div className="flex flex-col space-y-2">
                  {[
                    { label: "Settings", url: "/settings" },
                    { label: "Help", url: "/help" },
                    { label: "Logout", url: "/logout" }
                  ].map((item, index) => (
                    <Link
                      key={index}
                      href={item.url}
                      className="flex items-center px-4 py-2 rounded-lg text-[#667085] hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-[#371b97] focus:ring-offset-2 transition-colors duration-200 min-h-[44px]"
                    >
                      <span className="text-sm">{item.label}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </nav>
        </div>

        {/* Background Elements - Only for desktop */}
        <div className="hidden lg:block pointer-events-none">
            <Image src={"/bg.png" } alt="Background" width={1000} height={1000} className="w-dvw translate-x-1/4 h-dvh object-cover absolute inset-0 left-0 -z-10" />       
        </div>

        {/* Main Content Container */}
        <div className="flex-1 flex flex-col justify-between p-4 sm:p-6 md:p-8 lg:p-16" data-node-id="186:3272">
          {/* Header Section */}
          <div className="flex items-start justify-between w-full lg:flex-row flex-col gap-6 lg:gap-16" data-node-id="186:3273">
            {/* CAG Logo Section */}
            <div className="flex-shrink-0 w-full lg:w-auto">
              <Image 
                src={"/CAG Logo.svg"} 
                alt="CAG Logo" 
                width={300} 
                height={300} 
                className="w-full max-w-[250px] sm:max-w-[300px] lg:max-w-none h-auto"
                priority
              />
            </div>
            
            {/* Right Section with Tagline and Button */}
            <div className="flex flex-col gap-4 sm:gap-5 md:gap-6 lg:gap-6 flex-1 lg:justify-end md:justify-start" data-node-id="186:3290">
              <div className="font-archivo font-semibold text-[#344054] text-[20px] sm:text-[24px] md:text-[24px] lg:text-[28px] tracking-[2.4px] sm:tracking-[2.88px] md:tracking-[2.88px] lg:tracking-[3.36px] leading-[28px] sm:leading-[32px] md:leading-[32px] lg:leading-[40px]" data-node-id="186:3291">
                <p className="whitespace-pre-wrap">REBOOTING GOVERNMENT INNOVATION FROM WITHIN</p>
              </div>
              
              <Link 
                href="/agenda" 
                className="bg-gradient-to-r from-[#08d9dc] to-[#b274ff] flex items-center justify-center gap-2 px-4 py-3 sm:px-5 sm:py-2.5 md:px-5 md:py-2.5 lg:px-6 lg:py-3 rounded-full w-full sm:w-fit hover:from-[#06c5c8] hover:to-[#9f66e6] focus:outline-none focus:ring-2 focus:ring-[#08d9dc] focus:ring-offset-2 transition-all duration-200 transform hover:scale-105 active:scale-95 min-h-[44px]" 
                data-name="Buttons/Button Neutral" 
                data-node-id="186:3292"
                aria-label="View agenda"
              >
                <div className="font-archivo font-semibold text-white text-[12px] sm:text-[14px] md:text-[14px] lg:text-[16px] tracking-[0.72px] sm:tracking-[0.84px] md:tracking-[0.84px] lg:tracking-[0.96px] leading-[18px] sm:leading-[20px] md:leading-[20px] lg:leading-[24px]" data-node-id="I186:3292;17992:18189">
                  <p>VIEW AGENDA</p>
                </div>
                <div className="w-[14px] h-[14px] sm:w-[16px] sm:h-[16px] md:w-[16px] md:h-[16px] lg:w-[18px] lg:h-[18px]" data-name="arrow-narrow-up-right" data-node-id="I186:3292;17992:18190">
                  <svg className="w-full h-full text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7V17" />
                  </svg>
                </div>
              </Link>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="flex gap-4 sm:gap-5 md:gap-4 lg:gap-5 lg:flex-row flex-col lg:items-end md:items-start" data-node-id="186:3293">
            <Link 
              href="/create-project" 
              className="flex flex-col gap-1 sm:gap-2 md:gap-2 lg:gap-2 group cursor-pointer hover:opacity-80 focus:outline-none focus:ring-2 focus:ring-[#344054] focus:ring-offset-2 rounded-lg p-2 -m-2 transition-all duration-200 min-h-[44px]" 
              data-node-id="186:3294"
              aria-label="Start creating a new project"
            >
              <div className="flex items-end gap-1 sm:gap-2 md:gap-2 lg:gap-2" data-node-id="186:3295">
                <div className="font-archivo font-semibold text-[#344054] text-[28px] sm:text-[32px] md:text-[32px] lg:text-[38px] tracking-[0.84px] sm:tracking-[0.96px] md:tracking-[0.96px] lg:tracking-[1.14px] leading-[32px] sm:leading-[36px] md:leading-[36px] lg:leading-[40px] border-b-2 sm:border-b-2 md:border-b-2 lg:border-b-4 border-[#344054] pb-1 sm:pb-2 md:pb-2 lg:pb-3 group-hover:border-[#08d9dc] transition-colors duration-200" data-node-id="186:3296">
                  <p className="whitespace-pre-wrap">START CREATING</p>
                </div>
                <div className="w-[40px] h-[40px] sm:w-[48px] sm:h-[48px] md:w-[48px] md:h-[48px] lg:w-[65px] lg:h-[65px] group-hover:scale-110 transition-transform duration-200" data-name="arrow-narrow-up-right" data-node-id="186:3297">
                  <svg className="w-full h-full text-[#344054] group-hover:text-[#08d9dc] transition-colors duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7V17" />
                  </svg>
                </div>
              </div>
            </Link>
            
            <div className="flex items-center lg:items-center md:items-start sm:items-start" data-node-id="186:3298">
              <div className="font-archivo font-semibold text-[#344054] text-[18px] sm:text-[20px] md:text-[20px] lg:text-[24px] tracking-[2.16px] sm:tracking-[2.4px] md:tracking-[2.4px] lg:tracking-[2.88px] lg:whitespace-nowrap md:whitespace-normal sm:whitespace-normal leading-[24px] sm:leading-[24px] md:leading-[28px] lg:leading-[normal]" data-node-id="186:3299">
                <p>LAUNCH YOUR EXCITING NEW PROJECT NOW</p>
              </div>
            </div>
          </div>

          {/* Decorative Elements - Only for desktop */}
          <div className="absolute -top-24 right-0 w-1/2 h-32 bg-gradient-to-r from-[#08d9dc] to-[#b274ff] rounded-e-none rounded-full opacity-100"></div>
          <div className="absolute -bottom-24 left-0 w-1/2 h-32 bg-gradient-to-r from-[#08d9dc] to-[#b274ff] rounded-s-none rounded-full opacity-100"></div>
        </div>
      </div>
    </div>
  );
}
