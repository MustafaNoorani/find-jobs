"use client";

import Navbar from "@/components/Navbar";
import JobCard from "@/components/JobCard";
import Image from "next/image";

export default function Home() {
  // Sample job data
  const Jobs = [
    { role: "UI/UX Designer", company: "Teams", location: "Seattle, USA (Remote)", timePosted: "1 day ago", applicants: 22, promoted: true, iconColor: "purple" },
    { role: "Frontend Developer", company: "Microsoft", location: "San Francisco, USA", timePosted: "2 days ago", applicants: 45, promoted: true, iconColor: "blue" },
    { role: "Product Manager", company: "Google", location: "New York, USA (Remote)", timePosted: "3 days ago", applicants: 38, promoted: true, iconColor: "green" },
    { role: "Graphic Designer", company: "Adobe", location: "Los Angeles, USA", timePosted: "4 days ago", applicants: 29, promoted: true, iconColor: "orange" },
    { role: "Graphic Designer", company: "Adobe", location: "Los Angeles, USA", timePosted: "4 days ago", applicants: 29, promoted: true, iconColor: "orange" },
  ];
  const Jobs2 = [
    { role: "UI/UX Designer", company: "Teams", location: "Seattle, USA (Remote)", timePosted: "1 day ago", applicants: 22, iconColor: "purple" },
    { role: "Frontend Developer", company: "Microsoft", location: "San Francisco, USA", timePosted: "2 days ago", applicants: 45, iconColor: "blue" },
    { role: "Product Manager", company: "Google", location: "New York, USA (Remote)", timePosted: "3 days ago", applicants: 38, iconColor: "green" },
    { role: "Graphic Designer", company: "Adobe", location: "Los Angeles, USA", timePosted: "4 days ago", applicants: 29, iconColor: "orange" },
    { role: "Graphic Designer", company: "Adobe", location: "Los Angeles, USA", timePosted: "4 days ago", applicants: 29, iconColor: "orange" },
    { role: "UI/UX Designer", company: "Teams", location: "Seattle, USA (Remote)", timePosted: "1 day ago", applicants: 22, iconColor: "purple" },
    { role: "Frontend Developer", company: "Microsoft", location: "San Francisco, USA", timePosted: "2 days ago", applicants: 45, iconColor: "blue" },
    { role: "Product Manager", company: "Google", location: "New York, USA (Remote)", timePosted: "3 days ago", applicants: 38, iconColor: "green" },
    { role: "Graphic Designer", company: "Adobe", location: "Los Angeles, USA", timePosted: "4 days ago", applicants: 29, iconColor: "orange" },
    { role: "Graphic Designer", company: "Adobe", location: "Los Angeles, USA", timePosted: "4 days ago", applicants: 29, iconColor: "orange" }
  ];

  return (
    <>
      <main className="min-h-screen bg-secondary-black/5">
        <div className="max-w-[1920px] mx-auto px-6 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Left Column - Profile & Metrics */}
            <div className="lg:col-span-1 space-y-6">
              {/* Profile Card */}
              <div className="bg-white rounded-lg border border-secondary-black/20 overflow-hidden">
                <div className="relative h-32">
                  <Image
                    src="/home/cover-image.png"
                    alt="Cover"
                    width={400}
                    height={96}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2">
                    <div className="w-20 h-20 rounded-full border-4 border-white overflow-hidden bg-white">
                      <Image
                        src="/home/profileavatar.png"
                        alt="Albert Flores"
                        width={80}
                        height={80}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </div>
                <div className="pt-12 pb-6 px-6 text-center">
                  <h2 className="text-xl font-semibold text-secondary-black mb-1">Albert Flores</h2>
                  <p className="text-sm text-secondary-black/80 mb-2 max-w-xs mx-auto font-semibold" >
                    Senior Product Designer | UI/UX Designer | Graphic Designer | Web...
                  </p>
                  <p className="text-sm text-secondary-black/70 flex items-center justify-center">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="mr-1"
                    >
                      <path
                        d="M8 8.66667C9.47276 8.66667 10.6667 7.47276 10.6667 6C10.6667 4.52724 9.47276 3.33333 8 3.33333C6.52724 3.33333 5.33333 4.52724 5.33333 6C5.33333 7.47276 6.52724 8.66667 8 8.66667Z"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      />
                      <path
                        d="M2.66667 6.66667C2.66667 5.19391 3.86058 4 5.33333 4H10.6667C12.1394 4 13.3333 5.19391 13.3333 6.66667V12.6667C13.3333 13.403 12.7364 14 12 14H4C3.26362 14 2.66667 13.403 2.66667 12.6667V6.66667Z"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      />
                    </svg>
                    Clinton, Maryland
                  </p>
                </div>
              </div>

              {/* Metrics */}
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-secondary-black/80">Profile Visitors</span>
                    <span className="text-lg font-semibold text-primary-blue">140</span>
                  </div>
                  <div className="h-px bg-secondary-black/20"></div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Resume Viewers</span>
                    <span className="text-lg font-semibold text-primary-blue">20</span>
                  </div>
                  <div className="h-px bg-secondary-black/20"></div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">My Jobs</span>
                    <span className="text-lg font-semibold text-primary-blue">88</span>
                  </div>
                </div>
              </div>

              {/* Calendar */}
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-secondary-black">My calendar</h3>
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="text-secondary-black/50"
                  >
                    <path
                      d="M5 7.5L10 12.5L15 7.5"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-secondary-black/80">Upcoming Interviews</p>
                </div>
              </div>
            </div>

            {/* Right Column - Job Listings */}
            <div className="lg:col-span-3">
              {/* Header */}
              <div className="mb-8">
                <h1 className="text-3xl font-bold text-secondary-black mb-2">
                  Find your Dream Job, Albert!
                </h1>
                <p className="text-secondary-black/80">
                  Explore the latest job openings and apply for the best opportunities available today!
                </p>
              </div>
              <div className="flex items-center gap-3 w-full bg-white py-4 px-2 rounded-md mb-4">
                {/* Left Input */}
                <div className="relative flex-1 mx-w-sm">
                  <input
                    type="text"
                    placeholder="Job Title, Company, or Keywords"
                    className="w-full pl-10 pr-4 py-3 rounded-lg text-sm text-secondary-black/70 placeholder-secondary-black/50 focus:outline-none focus:bg-white"
                  />
                </div>

                {/* Right Select */}
                <select
                  className="px-4 py-3 bg-white focus:outline-none"
                >
                  <option value="">Job Type</option>
                  <option value="full-time">Full Time</option>
                  <option value="part-time">Part Time</option>
                  <option value="contract">Contract</option>
                  <option value="remote">Remote</option>
                </select>
                <select
                  className="px-4 py-3 bg-white focus:outline-none"
                >
                  <option value="">Select Location</option>
                  <option value="karachi">Karachi</option>
                  <option value="lahore">Lahore</option>
                  <option value="islamabad">Islamabad</option>
                </select>
                <button className="relative bg-primary-blue hover:bg-primary-blue/90 text-white pl-8 px-6 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap">
                  <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                    `<svg width="17" height="18" viewBox="0 0 17 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M16.2499 16.2707L13.6565 13.6773" stroke="#737A91" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" />
                      <path d="M12.8476 6.81944C12.8428 8.23721 12.3401 9.60824 11.4273 10.6931C10.5145 11.778 9.24967 12.5077 7.85361 12.755C6.45756 13.0022 5.01902 12.7512 3.78919 12.0458C2.55936 11.3403 1.61641 10.2253 1.12498 8.89545C0.633559 7.56556 0.624896 6.1053 1.10051 4.76967C1.57611 3.43405 2.50577 2.30794 3.72714 1.58797C4.94851 0.868 6.38397 0.599947 7.78286 0.830597C9.18175 1.06125 10.4552 1.77595 11.3808 2.84991" stroke="#737A91" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" />
                    </svg>`

                  </div>
                  Search
                </button>
              </div>

              {/* Similar Tags */}
              <div className="flex items-center gap-3 mb-8">
                <span className="text-sm text-secondary-black/80">Similar:</span>
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1.5 text-secondary-black/50 text-sm font-medium border border-secondary-black/20 rounded-md">
                    Frontend
                  </span>
                  <span className="px-3 py-1.5  text-secondary-black/50 text-sm font-medium border border-secondary-black/20 rounded-md">
                    Backend
                  </span>
                  <span className="px-3 py-1.5 text-secondary-black/50 text-sm font-medium border border-secondary-black/20 rounded-md">
                    Graphic Designer
                  </span>
                </div>
              </div>

              {/* Featured Jobs */}
              <div className="mb-10">
                <div className="flex items-center mb-4 gap-4">
                  <h2 className="text-xl font-semibold text-secondary-black">Featured Jobs</h2>
                  <button className="text-primary-blue hover:text-primary-blue/90 text-md font-medium underline">
                    See Featured Jobs
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 2xl:grid-cols-5 gap-4">
                  {Jobs.map((job, index) => (
                    <JobCard key={`featured-${index}`} {...job} />
                  ))}
                </div>
              </div>

              {/* Recommended Jobs */}
              <div className="mb-10">
                <div className="flex items-center mb-4 gap-4">
                  <h2 className="text-xl font-semibold text-gray-900">Recommended Jobs</h2>
                  <button className="text-primary-blue hover:text-primary-blue/90 text-md font-medium underline">
                    See Recommended Jobs
                  </button>
                </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 2xl:grid-cols-5 gap-4">
                    {Jobs2.map((job, index) => (
                      <JobCard key={`recommended-${index}`} {...job} />
                    ))}
                  </div>
              </div>

              {/* Latest Jobs */}
              <div className="mb-10">
                <div className="flex items-center mb-4 gap-4 ">
                  <h2 className="text-xl font-semibold text-gray-900">Latest Jobs</h2>
                  <button className="text-primary-blue hover:text-primary-blue/90 text-md font-medium underline">
                    See Latest Jobs
                  </button>
                </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 2xl:grid-cols-5 gap-4">
                    {Jobs2.map((job, index) => (
                      <JobCard key={`latest-${index}`} {...job} />
                    ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
