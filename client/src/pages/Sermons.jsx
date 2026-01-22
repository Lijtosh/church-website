import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Sermons = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [topicFilter, setTopicFilter] = useState('all');
    const [sortOrder, setSortOrder] = useState('newest');
    const [showAIModal, setShowAIModal] = useState(false);
    const [showStatsModal, setShowStatsModal] = useState(false);

    // AI Modal State
    const [aiConcern, setAiConcern] = useState('');
    const [aiDuration, setAiDuration] = useState('');
    const [aiRecommendations, setAiRecommendations] = useState([]);
    const [showAiResults, setShowAiResults] = useState(false);

    // Stats State
    const [watchedSermons, setWatchedSermons] = useState([]);
    const [stats, setStats] = useState({ count: 0, minutes: 0, topTopics: [] });

    const sermonsData = [
        { title: "Expect The Promise: Acts 1", topic: "Acts Series", date: "2020-11-03", duration: 28, speaker: "Pastor Livingstone", videoId: "cIKx8aiPo5E" },
        { title: "The Power of Community", topic: "Community", date: "2024-03-24", duration: 32, speaker: "CFH Media Team", videoId: "qJt08U25x8k" },
        { title: "Key to Breakthrough", topic: "Prayer", date: "2025-11-10", duration: 35, speaker: "CFH Leadership", videoId: "UOScf-KqjWY" },
        { title: "Rock of Faith", topic: "Faith", date: "2020-10-27", duration: 38, speaker: "CFH Chapel", videoId: "kkJry5covZE" },
        { title: "Patience in Trials", topic: "Faith", date: "2020-09-15", duration: 42, speaker: "CFH Media", videoId: "8WBe8tq-npg" },
        { title: "Blessedness of Generosity", topic: "Generosity", date: "2020-06-01", duration: 25, speaker: "Pastor Livingstone", videoId: "VW5Q-0YcaWA" },
    ];

    useEffect(() => {
        const storedWatched = JSON.parse(localStorage.getItem('watchedSermons')) || [];
        setWatchedSermons(storedWatched);
        updateStats(storedWatched);
    }, []);

    const updateStats = (watched) => {
        const count = watched.length;
        const minutes = watched.reduce((sum, title) => {
            const sermon = sermonsData.find(s => s.title === title);
            return sum + (sermon?.duration || 0);
        }, 0);

        const topicCounts = {};
        watched.forEach(title => {
            const sermon = sermonsData.find(s => s.title === title);
            if (sermon) {
                topicCounts[sermon.topic] = (topicCounts[sermon.topic] || 0) + 1;
            }
        });

        const topTopics = Object.entries(topicCounts)
            .sort(([, a], [, b]) => b - a);

        setStats({ count, minutes, topTopics });
    };

    const handleWatch = (title) => {
        if (!watchedSermons.includes(title)) {
            const newWatched = [...watchedSermons, title];
            setWatchedSermons(newWatched);
            localStorage.setItem('watchedSermons', JSON.stringify(newWatched));
            updateStats(newWatched);
        }
    };

    const getFilteredSermons = () => {
        let filtered = sermonsData.filter(sermon => {
            const matchesSearch = sermon.title.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesTopic = topicFilter === 'all' || sermon.topic === topicFilter;
            return matchesSearch && matchesTopic;
        });

        filtered.sort((a, b) => {
            const dateA = new Date(a.date);
            const dateB = new Date(b.date);
            return sortOrder === 'newest' ? dateB - dateA : dateA - dateB;
        });

        return filtered;
    };

    const handleAiRecommendation = () => {
        if (!aiConcern || !aiDuration) {
            alert('Please select both options');
            return;
        }

        let recommended = sermonsData.filter(s => s.topic === aiConcern);

        if (aiDuration === 'short') {
            recommended = recommended.filter(s => s.duration <= 30);
        } else if (aiDuration === 'medium') {
            recommended = recommended.filter(s => s.duration > 30 && s.duration <= 45);
        } else {
            recommended = recommended.filter(s => s.duration > 45);
        }

        setAiRecommendations(recommended);
        setShowAiResults(true);
    };

    const resetAi = () => {
        setShowAiResults(false);
        setAiConcern('');
        setAiDuration('');
        setAiRecommendations([]);
    };

    return (
        <main className="relative z-10 pt-16 pb-16 min-h-screen text-gray-100">
            <video autoPlay muted loop playsInline className="bg-video-overlay">
                <source src="/Static/JPG/hands-dancing-crowd-SBV-311318519-preview.mp4" type="video/mp4" />
            </video>

            <div className="container mx-auto px-4">
                <div className="flex justify-between items-start mb-16">
                    <div className="flex-1">
                        <div className="text-center mb-8">
                            <span className="text-cfh-green font-bold uppercase tracking-[0.3em] text-sm mb-4 block">Dive into the Word</span>
                            <h1 className="text-6xl md:text-8xl font-black mb-6 text-white tracking-tighter">Life-Changing <span className="text-cfh-green">Messages.</span></h1>
                            <p className="text-gray-400 max-w-2xl mx-auto text-xl leading-relaxed">Grow in faith through practical, spirit-led messages. Stream the latest or explore our full archive below.</p>
                        </div>
                    </div>
                    <button onClick={() => setShowStatsModal(true)} className="mt-4 px-6 py-3 bg-cfh-gold hover:bg-cfh-gold-hover text-cfh-dark font-bold rounded-xl transition flex items-center gap-2 whitespace-nowrap">
                        <i className="fas fa-chart-pie"></i> Your Stats
                    </button>
                </div>

                <div className="mb-20 relative group">
                    <div className="absolute -inset-1 bg-gradient-to-r from-cfh-green to-cfh-gold rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
                    <div className="relative bg-gray-900 border border-gray-800 p-8 md:p-12 rounded-2xl shadow-2xl">
                        <h2 className="text-4xl font-black text-white mb-8 flex items-center">
                            <i className="fas fa-fire text-cfh-gold mr-4 animate-pulse"></i> CURRENT SERIES: <span className="ml-3 text-cfh-green">UNSHAKABLE HOPE</span>
                        </h2>
                        <div className="grid lg:grid-cols-2 gap-12 items-center">
                            <div className="aspect-video rounded-xl overflow-hidden shadow-2xl border-2 border-gray-800">
                                <iframe src="https://www.youtube.com/embed/cIKx8aiPo5E" frameBorder="0" allowFullScreen title="Current Series"></iframe>
                            </div>
                            <div>
                                <p className="text-xl text-gray-300 mb-6 leading-relaxed">
                                    In a world full of uncertainty, where do you anchor your soul? This powerful series explores the biblical foundation of hope that cannot be shaken by trials or fear.
                                </p>
                                <div className="space-y-4 mb-8">
                                    <div className="flex items-center text-gray-400"><i className="fas fa-calendar-check w-8 text-cfh-gold text-xl"></i> <span>Next Message: <strong>Sunday, April 20</strong></span></div>
                                    <div className="flex items-center text-gray-400"><i className="fas fa-user-check w-8 text-cfh-gold text-xl"></i> <span>Speaker: <strong>Pastor Livingstone</strong></span></div>
                                    <div className="flex items-center text-gray-400"><i className="fas fa-clock w-8 text-cfh-gold text-xl"></i> <span>Duration: <strong>4 Weeks</strong></span></div>
                                </div>
                                <a href="https://www.youtube.com/@cfhchapel2018" target="_blank" rel="noreferrer" className="inline-block w-full text-center py-4 bg-cfh-green hover:bg-cfh-green-hover text-white font-black rounded-xl transition-all shadow-xl no-underline">
                                    VIEW SERIES PLAYLIST <i className="fas fa-list-ul ml-2"></i>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mb-12 bg-gray-800/50 backdrop-blur-md p-6 rounded-2xl border border-gray-700">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div className="relative">
                            <i className="fas fa-search absolute left-4 top-4 text-gray-500"></i>
                            <input
                                type="text"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                placeholder="Search title or scripture..."
                                className="w-full pl-12 p-3.5 rounded-xl bg-gray-900 border border-gray-700 text-white focus:ring-2 focus:ring-cfh-green outline-none transition"
                            />
                        </div>
                        <select
                            value={topicFilter}
                            onChange={(e) => setTopicFilter(e.target.value)}
                            className="p-3.5 rounded-xl bg-gray-900 border border-gray-700 text-white focus:ring-2 focus:ring-cfh-green outline-none cursor-pointer"
                        >
                            <option value="all">All Topics (Filter)</option>
                            <option value="Acts Series">Acts Series</option>
                            <option value="Community">Authentic Community</option>
                            <option value="Prayer">Prayer & Fasting</option>
                            <option value="Faith">Faith & Patience</option>
                            <option value="Generosity">Grace of Giving</option>
                        </select>
                        <select
                            value={sortOrder}
                            onChange={(e) => setSortOrder(e.target.value)}
                            className="p-3.5 rounded-xl bg-gray-900 border border-gray-700 text-white focus:ring-2 focus:ring-cfh-green outline-none cursor-pointer"
                        >
                            <option value="newest">Sort: Newest First</option>
                            <option value="oldest">Sort: Oldest First</option>
                        </select>
                        <button onClick={() => setShowAIModal(true)} className="p-3.5 rounded-xl bg-cfh-green hover:bg-cfh-green-hover text-white font-bold transition flex items-center justify-center gap-2">
                            <i className="fas fa-robot"></i> AI Recommend
                        </button>
                    </div>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {getFilteredSermons().map((sermon, index) => (
                        <div key={index} className="sermon-card animate-in" style={{ animationDelay: `${index * 0.1}s` }}>
                            <div className="aspect-video">
                                <iframe src={`https://www.youtube.com/embed/${sermon.videoId}`} frameBorder="0" title={sermon.title}></iframe>
                            </div>
                            <div className="p-6">
                                <span className="text-xs text-cfh-gold uppercase font-black tracking-widest">{sermon.topic}</span>
                                <h3 className="text-2xl font-black mt-2 mb-3 leading-tight">{sermon.title}</h3>
                                <div className="text-gray-400 text-sm space-y-1 mb-4">
                                    <p><i className="fas fa-user-circle mr-2 text-cfh-green"></i> {sermon.speaker}</p>
                                    <p><i className="fas fa-clock mr-2 text-cfh-green"></i> {sermon.duration} min</p>
                                </div>
                                <a
                                    href={`https://www.youtube.com/watch?v=${sermon.videoId}`}
                                    target="_blank"
                                    rel="noreferrer"
                                    onClick={() => handleWatch(sermon.title)}
                                    className="inline-flex items-center text-cfh-green font-bold no-underline group cursor-pointer"
                                >
                                    WATCH NOW <i className="fas fa-arrow-right ml-2 transform group-hover:translateX-2 transition"></i>
                                </a>
                            </div>
                        </div>
                    ))}
                    {getFilteredSermons().length === 0 && (
                        <div className="col-span-full text-center py-12">
                            <p className="text-gray-400 text-xl">No sermons match your search. Try different filters!</p>
                        </div>
                    )}
                </div>

                <div className="mt-20 text-center bg-gradient-to-br from-gray-800 to-cfh-dark p-12 rounded-3xl border border-gray-700 shadow-2xl">
                    <h3 className="text-3xl font-black mb-4">Looking for more?</h3>
                    <p className="text-gray-400 mb-8 max-w-xl mx-auto">Explore over 5 years of spirit-filled messages, worship sets, and highlights on our official YouTube channel.</p>
                    <a href="https://www.youtube.com/@cfhchapel2018" target="_blank" rel="noreferrer" className="px-10 py-4 bg-cfh-gold hover:bg-cfh-gold-hover text-cfh-dark font-black rounded-full transition-transform hover:scale-105 no-underline inline-flex items-center">
                        <i className="fab fa-youtube mr-3 text-2xl"></i> VISIT YOUTUBE CHANNEL
                    </a>
                </div>
            </div>

            {/* AI Recommender Modal */}
            {showAIModal && (
                <div className="fixed inset-0 bg-black/80 z-[100] flex items-center justify-center p-4 backdrop-blur-sm">
                    <div className="bg-gray-900 rounded-2xl border-2 border-cfh-green max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-in">
                        <div className="sticky top-0 bg-gray-900 border-b border-gray-700 p-6 flex justify-between items-center">
                            <h2 className="text-3xl font-black text-cfh-green flex items-center gap-3">
                                <i className="fas fa-magic"></i> AI Sermon Recommender
                            </h2>
                            <button onClick={() => setShowAIModal(false)} className="text-gray-400 hover:text-white text-2xl">
                                <i className="fas fa-times"></i>
                            </button>
                        </div>

                        <div className="p-8">
                            {!showAiResults ? (
                                <div className="space-y-6">
                                    <div>
                                        <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                                            <i className="fas fa-heart text-cfh-gold"></i> What's on your heart today?
                                        </h3>
                                        <div className="space-y-3">
                                            {['Faith', 'Prayer', 'Community', 'Generosity'].map(topic => (
                                                <label key={topic} className={`flex items-center p-4 bg-gray-800 rounded-lg cursor-pointer hover:bg-gray-700 transition border ${aiConcern === topic ? 'border-cfh-green' : 'border-gray-700'}`}>
                                                    <input type="radio" name="concern" value={topic} checked={aiConcern === topic} onChange={(e) => setAiConcern(e.target.value)} className="w-5 h-5 text-cfh-green" />
                                                    <span className="ml-3 text-white font-medium">{topic === 'Community' ? 'Relationships & Community' : topic === 'Generosity' ? 'Giving & Generosity' : topic === 'Prayer' ? 'Prayer & Breakthrough' : 'Building my Faith'}</span>
                                                </label>
                                            ))}
                                        </div>
                                    </div>

                                    <div>
                                        <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                                            <i className="fas fa-clock text-cfh-gold"></i> How much time do you have?
                                        </h3>
                                        <div className="space-y-3">
                                            {[
                                                { val: 'short', label: 'Short (5-15 min)' },
                                                { val: 'medium', label: 'Medium (15-45 min)' },
                                                { val: 'long', label: 'Long (45+ min)' }
                                            ].map(opt => (
                                                <label key={opt.val} className={`flex items-center p-4 bg-gray-800 rounded-lg cursor-pointer hover:bg-gray-700 transition border ${aiDuration === opt.val ? 'border-cfh-green' : 'border-gray-700'}`}>
                                                    <input type="radio" name="duration" value={opt.val} checked={aiDuration === opt.val} onChange={(e) => setAiDuration(e.target.value)} className="w-5 h-5 text-cfh-green" />
                                                    <span className="ml-3 text-white font-medium">{opt.label}</span>
                                                </label>
                                            ))}
                                        </div>
                                    </div>

                                    <button onClick={handleAiRecommendation} className="w-full py-4 bg-cfh-gold hover:bg-cfh-gold-hover text-cfh-dark font-black rounded-xl transition flex items-center justify-center gap-2 text-lg">
                                        <i className="fas fa-spark"></i> Get AI Recommendations
                                    </button>
                                </div>
                            ) : (
                                <div className="space-y-6">
                                    <div className="bg-cfh-green/10 border border-cfh-green rounded-xl p-6">
                                        <h3 className="text-2xl font-black text-cfh-green mb-4 flex items-center gap-2">
                                            <i className="fas fa-check-circle"></i> Recommended For You
                                        </h3>
                                        <div className="space-y-4">
                                            {aiRecommendations.length > 0 ? aiRecommendations.map((s, i) => (
                                                <div key={i} className="bg-gray-800 p-4 rounded-lg border-l-4 border-cfh-green hover:bg-gray-700 transition">
                                                    <h4 className="text-lg font-bold text-white">{s.title}</h4>
                                                    <p className="text-sm text-gray-400 mt-1">
                                                        <i className="fas fa-user mr-1"></i> {s.speaker} |
                                                        <i className="fas fa-clock mr-1"></i> {s.duration} min
                                                    </p>
                                                </div>
                                            )) : <p className="text-gray-400">No sermons match your preferences. Try adjusting your selections!</p>}
                                        </div>
                                    </div>
                                    <button onClick={resetAi} className="w-full py-3 bg-gray-800 hover:bg-gray-700 text-white font-bold rounded-xl transition">
                                        <i className="fas fa-redo"></i> Get Different Recommendations
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* Stats Modal */}
            {showStatsModal && (
                <div className="fixed inset-0 bg-black/80 z-[100] flex items-center justify-center p-4 backdrop-blur-sm">
                    <div className="bg-gray-900 rounded-2xl border-2 border-cfh-gold max-w-2xl w-full shadow-2xl animate-in">
                        <div className="bg-gradient-to-r from-cfh-green to-cfh-gold p-8 rounded-t-2xl">
                            <div className="flex justify-between items-center">
                                <h2 className="text-3xl font-black text-white flex items-center gap-3">
                                    <i className="fas fa-chart-pie"></i> Your Engagement Stats
                                </h2>
                                <button onClick={() => setShowStatsModal(false)} className="text-white text-2xl hover:scale-110">
                                    <i className="fas fa-times"></i>
                                </button>
                            </div>
                        </div>

                        <div className="p-8 space-y-6">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="bg-gray-800 p-6 rounded-xl text-center">
                                    <div className="text-4xl font-black text-cfh-green">{stats.count}</div>
                                    <p className="text-gray-400 mt-2">Sermons Watched</p>
                                </div>
                                <div className="bg-gray-800 p-6 rounded-xl text-center">
                                    <div className="text-4xl font-black text-cfh-gold">{stats.minutes}</div>
                                    <p className="text-gray-400 mt-2">Minutes Watched</p>
                                </div>
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-white mb-3">Top Topics</h3>
                                <div className="space-y-2">
                                    {stats.topTopics.length > 0 ? stats.topTopics.map(([topic, count], i) => (
                                        <div key={i} className="flex justify-between items-center">
                                            <span className="text-gray-400">{topic}</span>
                                            <div className="flex items-center gap-2">
                                                <div className="w-32 h-2 bg-gray-700 rounded-full overflow-hidden">
                                                    <div className="h-full bg-cfh-green" style={{ width: `${(count / stats.count) * 100}%` }}></div>
                                                </div>
                                                <span className="text-cfh-green font-bold">{count}</span>
                                            </div>
                                        </div>
                                    )) : <p className="text-gray-400">No sermons watched yet</p>}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </main>
    );
};

export default Sermons;
