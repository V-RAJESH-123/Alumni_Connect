import React, { useEffect, useState } from 'react';
import { FaEnvelope, FaCalendarAlt, FaClock, FaPlayCircle, FaUsers, FaHandsHelping, FaBriefcase, FaComments, FaQuoteLeft } from 'react-icons/fa';
import Slider from 'react-slick';
// Using network image for hero section
import network from '../../assets/network3.jpg'
import web from '../../assets/webi2.jpg';
import Nav from '../Nav';
import { Link } from 'react-router-dom';
import meet from '../../assets/meet.jpg';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Network = () => {
  // Data state
  const [meetings, setMeetings] = useState([]);
  const [webinars, setWebinars] = useState([]);
  const [activeTab, setActiveTab] = useState('meetings');

  // Helper: derive initials for avatar placeholders
  const getInitials = (fullName = '') => {
    try {
      const parts = fullName.trim().split(' ');
      const first = parts[0]?.[0] || '';
      const last = parts.length > 1 ? parts[parts.length - 1][0] : '';
      return (first + last).toUpperCase();
    } catch {
      return '';
    }
  };

  // Fetch meetings and webinars data from APIs when the component mounts
  useEffect(() => {
    const fetchMeetings = async () => {
      try {
        const response = await fetch('/api/meet/get/all', {
          method: 'GET',
          credentials: 'include', // Include credentials (cookies, etc.) with the request
        });
        const data = await response.json();
        setMeetings(data);
      } catch (error) {
        console.error('Error fetching meeting data:', error);
      }
    };

    const fetchWebinars = async () => {
      try {
        const response = await fetch('/api/webinar/get/all', {
          method: 'GET',
          credentials: 'include', // Include credentials (cookies, etc.) with the request
        });
        const data = await response.json();

        console.log('Webinars data:', data); // Log the response to see its structure

        // Ensure data is an array
        if (Array.isArray(data)) {
          setWebinars(data);
        } else {
          console.error('Invalid webinars data format');
        }
      } catch (error) {
        console.error('Error fetching webinar data:', error);
      }
    };

    fetchMeetings();
    fetchWebinars();
  }, []);

  // Sample alumni data with email contact
  const alumniData = [
    { id: 1, name: 'Priya Ramesh', story: "She went on to co-found a tech startup that focuses on AI-driven healthcare solutions. Her company recently received a significant investment and is revolutionizing patient care through innovative diagnostic tools. Priya's journey from a passionate student to a successful entrepreneur is an inspiration to many.", email: "alumni1@example.com" },
    { id: 2, name: 'Rohit Kumar', story: "Rohit Kumar, an alumnus from the Mechanical Engineering department, has made significant strides in the automotive industry. After completing his Masters in Automotive Engineering abroad, he joined a leading automobile company and played a crucial role in designing eco-friendly, electric vehicles. His contributions are making a substantial impact on sustainable transportation.", email: "alumni2@example.com" },
    { id: 3, name: 'Anjali Mehta', story: "Anjali Mehta, who graduated from GMRIT with a degree in Electronics and Communication Engineering, now works as a Senior Network Engineer at a global telecommunications company. She has been instrumental in developing next-generation network solutions and has received multiple accolades for her innovative contributions. Anjali’s dedication to her field has not only elevated her career but also advanced technological progress.", email: "alumni3@example.com" },
  ];

  // Carousel settings for Alumni Stories
  const carouselSettings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4200,
    arrows: false,
    fade: true,
    cssEase: 'ease-in-out',
    adaptiveHeight: true,
    pauseOnHover: true,
    pauseOnFocus: true,
    pauseOnDotsHover: true,
    swipeToSlide: true,
    touchThreshold: 12,
    dotsClass: 'slick-dots !bottom-0',
    appendDots: dots => (
      <ul className="!m-0 flex items-center justify-center gap-2">{dots}</ul>
    ),
    customPaging: i => (
      <button
        aria-label={`Go to slide ${i + 1}`}
        className="h-2.5 w-2.5 rounded-full bg-slate-300 hover:bg-slate-400 transition shadow-[0_0_0_2px_rgba(255,255,255,0.9)]"
      />
    ),
  };

  return (
    <>
      <Nav />
      {/* Hero */}
      <div className="relative overflow-hidden">
        <img src={network} alt="Network hero" className="w-full h-[320px] md:h-[380px] object-cover object-center" />
        {/* Light dark overlay over the image */}
        <div className="absolute inset-0 bg-black/20 md:bg-gradient-to-r md:from-black/25 md:via-black/10 md:to-transparent pointer-events-none"></div>
        <div className="absolute inset-0 flex items-center">
          <div className="container mx-auto px-6">
            <div>
              <div className="inline-block rounded-2xl px-5 py-3 bg-gradient-to-r from-indigo-700/70 via-violet-700/60 to-fuchsia-700/60 ring-1 ring-white/10 shadow-2xl backdrop-blur-[1px]">
                <h1 className="font-serif text-white text-4xl sm:text-5xl md:text-5xl font-extrabold tracking-tight leading-tight drop-shadow-[0_4px_12px_rgba(0,0,0,0.45)]">
                  Alumni Network Hub
                </h1>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Community actions (special hub section without numbers) */}
      <div className="container mx-auto px-6 mt-10 space-y-6">
        {/* Quick actions */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <a href="#events" className="group rounded-2xl bg-white/90 backdrop-blur border border-gray-100 p-5 shadow-sm hover:shadow-lg transition flex items-start gap-3 hover:-translate-y-0.5 transition-transform ring-1 ring-transparent hover:ring-blue-100">
            <div className="p-3 rounded-xl bg-blue-50 text-blue-700"><FaUsers /></div>
            <div>
              <div className="font-bold text-gray-800 group-hover:text-blue-700">Join a Chapter</div>
              <div className="text-sm text-gray-600">Jump to upcoming webinars and meetings.</div>
            </div>
          </a>
          <Link to="/contributions" className="group rounded-2xl bg-white/90 backdrop-blur border border-gray-100 p-5 shadow-sm hover:shadow-lg transition flex items-start gap-3 hover:-translate-y-0.5 transition-transform ring-1 ring-transparent hover:ring-emerald-100">
            <div className="p-3 rounded-xl bg-emerald-50 text-emerald-700"><FaHandsHelping /></div>
            <div>
              <div className="font-bold text-gray-800 group-hover:text-emerald-700">Contributions</div>
              <div className="text-sm text-gray-600">Give back through talks, mentorship, and volunteering.</div>
            </div>
          </Link>
          <Link to="/career_alerts" className="group rounded-2xl bg-white/90 backdrop-blur border border-gray-100 p-5 shadow-sm hover:shadow-lg transition flex items-start gap-3 hover:-translate-y-0.5 transition-transform ring-1 ring-transparent hover:ring-indigo-100">
            <div className="p-3 rounded-xl bg-indigo-50 text-indigo-700"><FaBriefcase /></div>
            <div>
              <div className="font-bold text-gray-800 group-hover:text-indigo-700">Share an Opportunity</div>
              <div className="text-sm text-gray-600">Post jobs, internships, referrals, or projects.</div>
            </div>
          </Link>
          <Link to="/forum" className="group rounded-2xl bg-white/90 backdrop-blur border border-gray-100 p-5 shadow-sm hover:shadow-lg transition flex items-start gap-3 hover:-translate-y-0.5 transition-transform ring-1 ring-transparent hover:ring-rose-100">
            <div className="p-3 rounded-xl bg-rose-50 text-rose-700"><FaComments /></div>
            <div>
              <div className="font-bold text-gray-800 group-hover:text-rose-700">Start a Discussion</div>
              <div className="text-sm text-gray-600">Ask questions and exchange ideas with the community.</div>
            </div>
          </Link>
        </div>
      </div>

      <div className="container mx-auto p-8 space-y-12">

        {/* About section */}
        <section className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 rounded-2xl p-6 md:p-8">
          <div className="grid md:grid-cols-2 gap-6 items-center">
            <img
              src="https://alumnihub.isavesit.org.in/static/media/Image3.5a78e629.svg"
              alt="Alumni Page Illustration"
              className="w-full max-w-sm mx-auto"
            />
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-3">Welcome to the Alumni Hub</h2>
              <p className="text-gray-600 leading-relaxed">
                Discover inspiring stories, connect with mentors, and explore career pathways. Join exclusive sessions, workshops and networking events curated to elevate your professional journey.
              </p>
              <div className="mt-4">
                <a href="/events" className="inline-block px-4 py-2 rounded-lg bg-blue-600 text-white font-semibold shadow hover:bg-blue-700 transition">View Events</a>
              </div>
            </div>
          </div>
        </section>

        {/* Events Tabs */}
        <section id="events" className="scroll-mt-28">
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-5">Join Online Meetings & Webinars</h2>
          <div className="flex justify-center mb-6">
            <div className="bg-white rounded-xl shadow p-1 inline-flex">
              <button
                onClick={() => setActiveTab('meetings')}
                className={`px-5 py-2 rounded-lg text-sm font-semibold transition ${activeTab === 'meetings' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:text-blue-700'}`}
              >Meetings</button>
              <button
                onClick={() => setActiveTab('webinars')}
                className={`px-5 py-2 rounded-lg text-sm font-semibold transition ${activeTab === 'webinars' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:text-blue-700'}`}
              >Webinars</button>
            </div>
          </div>

          {activeTab === 'meetings' ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {meetings.length === 0 ? (
                <p className="text-center text-gray-600 col-span-full">No current meetings...</p>
              ) : (
                meetings.map((meeting) => (
                  <div key={meeting.meet_id} className="group bg-white border border-gray-100 rounded-2xl shadow hover:shadow-lg transition overflow-hidden flex flex-col">
                    <div className="relative">
                      <img src={meet} alt="Meeting" className="w-full h-40 object-cover" />
                      <span className="absolute top-3 left-3 text-xs font-semibold bg-white/90 text-blue-700 px-2.5 py-1 rounded-full">Live Session</span>
                    </div>
                    <div className="p-5 flex-1 flex flex-col">
                      <h3 className="text-lg font-bold text-gray-800 group-hover:text-blue-700">{meeting.title}</h3>
                      <p className="text-gray-600 mt-1 line-clamp-2">{meeting.description}</p>
                      <div className="mt-3 space-y-1 text-sm text-gray-600">
                        <div className="flex items-center gap-2"><FaCalendarAlt className="text-blue-600" /> {new Date(meeting.date).toLocaleDateString()}</div>
                        <div className="flex items-center gap-2"><FaClock className="text-blue-600" /> {new Date(`1970-01-01T${meeting.time}`).toLocaleTimeString()}</div>
                        <div className="flex items-center gap-2"><FaClock className="text-rose-500" /> Deadline: {new Date(meeting.deadline).toLocaleString()}</div>
                      </div>
                      <a
                        href={meeting.meet_link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center justify-center gap-2 w-full bg-blue-600 text-white font-semibold px-4 py-2.5 rounded-lg hover:bg-blue-700 transition"
                      >
                        <FaPlayCircle /> Join Now
                      </a>
                    </div>
                  </div>
                ))
              )}
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {webinars.length === 0 ? (
                <p className="text-center text-gray-600 col-span-full">No current webinars...</p>
              ) : (
                webinars.map((webinar) => (
                  <div key={webinar.webinar_id} className="group bg-white border border-gray-100 rounded-2xl shadow hover:shadow-lg transition overflow-hidden flex flex-col">
                    <div className="relative">
                      <img src={webinar.thumbnail || web} alt={webinar.title} className="w-full h-40 object-cover" />
                      <span className="absolute top-3 left-3 text-xs font-semibold bg-white/90 text-indigo-700 px-2.5 py-1 rounded-full">Webinar</span>
                    </div>
                    <div className="p-5 flex-1 flex flex-col">
                      <h3 className="text-lg font-bold text-gray-800 group-hover:text-indigo-700">{webinar.title}</h3>
                      <p className="text-gray-600 mt-1 line-clamp-2">{webinar.description}</p>
                      <div className="mt-3 space-y-1 text-sm text-gray-600">
                        <div className="flex items-center gap-2"><FaCalendarAlt className="text-indigo-600" /> {new Date(webinar.date).toLocaleDateString()}</div>
                        <div className="flex items-center gap-2"><FaClock className="text-indigo-600" /> {new Date(`1970-01-01T${webinar.time}`).toLocaleTimeString()}</div>
                      </div>
                      <a
                        href={webinar.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center justify-center gap-2 w-full bg-indigo-600 text-white font-semibold px-4 py-2.5 rounded-lg hover:bg-indigo-700 transition"
                      >
                        Register Now
                      </a>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </section>

        {/* Alumni Success Stories (Premium UI) */}
        <section id="stories" className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-50 via-white to-indigo-50 border border-indigo-100 p-6 md:p-10">
          <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-indigo-200/30 blur-3xl"></div>
          <div className="absolute -left-24 -bottom-24 h-64 w-64 rounded-full bg-blue-200/30 blur-3xl"></div>

          <div className="relative">
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 text-center">
              Alumni Success Stories
            </h2>
            <p className="text-center text-slate-600 max-w-3xl mx-auto mt-3">
              Inspiring journeys from our community — from deep-tech research to global leadership.
              Curated with the polish you’d expect from leading institutes.
            </p>

            {/* Highlighted carousel */}
            <div className="mt-8 bg-white/90 backdrop-blur rounded-3xl border border-slate-200 shadow-lg p-5 md:p-8">
              <Slider {...carouselSettings}>
                {alumniData.map((alumni) => (
                  <div key={alumni.id} className="px-2 sm:px-6">
                    <div className="grid md:grid-cols-[96px_1fr] gap-5 md:gap-7 items-start">
                      <div className="flex md:block justify-center">
                        <div className="h-24 w-24 rounded-2xl bg-gradient-to-br from-indigo-600 to-blue-600 text-white grid place-items-center font-extrabold text-2xl shadow-md">
                          {getInitials(alumni.name)}
                        </div>
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-2xl font-semibold text-slate-900">{alumni.name}</h3>
                        </div>
                        <div className="mt-3 inline-flex items-center justify-center h-10 w-10 rounded-full bg-indigo-50 text-indigo-600">
                          <FaQuoteLeft />
                        </div>
                        <p className="mt-2 text-slate-700 leading-relaxed text-lg">
                          “{alumni.story}”
                        </p>
                        <a href={`mailto:${alumni.email}`} className="mt-4 inline-flex items-center gap-2 text-indigo-700 font-semibold hover:underline">
                          <FaEnvelope /> Connect
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </Slider>
            </div>


          </div>
        </section>


      </div>
    </>
  );
};

export default Network;
