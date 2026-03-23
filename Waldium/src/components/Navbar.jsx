import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [activeMenu, setActiveMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="w-full border-b bg-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-3 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-2 font-bold text-lg md:text-xl">
          <div className="bg-black text-white w-8 h-8 flex items-center justify-center rounded">
            W
          </div>
          waldium
        </div>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-6 text-sm font-medium relative">

          {/* Platform */}
          <div
            onMouseEnter={() => setActiveMenu("platform")}
            onMouseLeave={() => setActiveMenu(null)}
            className="relative"
          >
            <button className="text-gray-600 hover:text-black">
              Platform ▾
            </button>

            {activeMenu === "platform" && (
              <div className="absolute left-0 mt-4 w-[600px] bg-white shadow-xl border rounded-xl p-6 grid grid-cols-2 gap-6 z-50">
                
                <div className="bg-gray-100 rounded-lg p-5">
                  <h3 className="text-lg font-semibold mb-2">Hosted CMS</h3>
                  <p className="text-gray-600 text-sm">
                    Publish to a professionally designed site on your custom domain.
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium">AI Content Writer</h4>
                    <p className="text-gray-500 text-sm">
                      Continuous research and drafting.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-medium">Content Scheduler</h4>
                    <p className="text-gray-500 text-sm">
                      Maintain content flow.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-medium">
                      Knowledge Base
                    </h4>
                    <p className="text-gray-500 text-sm">
                      Build from docs and sources.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Solutions */}
          <div
            onMouseEnter={() => setActiveMenu("solutions")}
            onMouseLeave={() => setActiveMenu(null)}
            className="relative"
          >
            <button className="text-gray-600 hover:text-black">
              Solutions ▾
            </button>

            {activeMenu === "solutions" && (
              <div className="absolute left-0 mt-4 w-[650px] bg-white shadow-xl border rounded-xl p-6 grid grid-cols-2 gap-8 z-50">
                
                <div>
                  <p className="text-xs text-gray-400 mb-3">USE-CASES</p>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium">Topic Research</h4>
                      <p className="text-sm text-gray-500">
                        Surface ideas.
                      </p>
                    </div>

                    <div>
                      <h4 className="font-medium">Enablement</h4>
                      <p className="text-sm text-gray-500">
                        Turn expertise into content.
                      </p>
                    </div>

                    <div>
                      <h4 className="font-medium">AI Search</h4>
                      <p className="text-sm text-gray-500">
                        Get discovered.
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <p className="text-xs text-gray-400 mb-3">CONTENT TYPES</p>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium">Brand Content</h4>
                      <p className="text-sm text-gray-500">
                        Showcase value.
                      </p>
                    </div>

                    <div>
                      <h4 className="font-medium">Feature Launches</h4>
                      <p className="text-sm text-gray-500">
                        Announce updates.
                      </p>
                    </div>

                    <div>
                      <h4 className="font-medium">Technical Guides</h4>
                      <p className="text-sm text-gray-500">
                        Publish tutorials.
                      </p>
                    </div>
                  </div>
                </div>

              </div>
            )}
          </div>

          {/* Links */}
          <a href="#" className="text-gray-600 hover:text-black">Pricing</a>
          <a href="#" className="text-gray-600 hover:text-black">Blog</a>
          <a href="#" className="text-gray-600 hover:text-black">Docs</a>
        </div>

        {/* Desktop Auth */}
        <div className="hidden lg:flex items-center gap-3">
          <button className="px-4 py-1.5 border rounded-md text-sm hover:bg-gray-100">
            Sign In
          </button>
          <button className="px-4 py-1.5 bg-black text-white rounded-md text-sm hover:opacity-90">
            Sign Up
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t px-6 py-4 space-y-4 bg-white">

          <div className="space-y-2">
            <p className="font-medium">Platform</p>
            <p className="text-sm text-gray-500">AI Content Writer</p>
            <p className="text-sm text-gray-500">Scheduler</p>
          </div>

          <div className="space-y-2">
            <p className="font-medium">Solutions</p>
            <p className="text-sm text-gray-500">Research</p>
            <p className="text-sm text-gray-500">AI Search</p>
          </div>

          <a className="block text-gray-700">Pricing</a>
          <a className="block text-gray-700">Blog</a>
          <a className="block text-gray-700">Docs</a>

          <div className="flex gap-3 pt-3">
            <button className="flex-1 border py-2 rounded-md">
              Sign In
            </button>
            <button className="flex-1 bg-black text-white py-2 rounded-md">
              Sign Up
            </button>
          </div>

        </div>
      )}
    </nav>
  );
}