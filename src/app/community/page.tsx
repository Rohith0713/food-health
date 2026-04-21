'use client';

import React, { useState } from 'react';
import { MessageSquare, Heart, Share2, TrendingUp, Users, Award, ThumbsUp } from 'lucide-react';

const COMMUNITY_POSTS = [
  {
    id: '1',
    author: 'Maya Chen',
    avatar: '🧑‍🦰',
    time: '2 hours ago',
    content: 'Just completed my 30-day clean eating challenge! Down 4.2 kg and sleeping so much better. The macro tracking on this app was a game-changer.',
    likes: 47,
    comments: 12,
    tag: 'Milestone'
  },
  {
    id: '2',
    author: 'Alex Reyes',
    avatar: '👨‍🦱',
    time: '5 hours ago',
    content: 'Has anyone tried intermittent fasting with strength training? Looking for meal timing tips to maximize protein synthesis during the eating window.',
    likes: 23,
    comments: 31,
    tag: 'Question'
  },
  {
    id: '3',
    author: 'Dr. Sarah Mitchell',
    avatar: '👩‍⚕️',
    time: '1 day ago',
    content: 'Reminder: Hydration directly affects your HRV readings. Aim for 2.5L daily, especially if you\'re training in warm environments. Your sleep quality will thank you.',
    likes: 89,
    comments: 8,
    tag: 'Expert Tip'
  },
  {
    id: '4',
    author: 'Jordan Kato',
    avatar: '🧑',
    time: '1 day ago',
    content: 'Week 12 of consistent sleep tracking. My average bedtime variance dropped from 1.5 hours to 22 minutes. Consistency really is king for recovery.',
    likes: 56,
    comments: 15,
    tag: 'Progress'
  },
];

const CHALLENGES = [
  { name: '7-Day Hydration Streak', participants: 1240, progress: 5, total: 7, icon: '💧' },
  { name: '10k Steps Daily', participants: 892, progress: 3, total: 7, icon: '🏃' },
  { name: 'Protein Goal Mastery', participants: 634, progress: 6, total: 10, icon: '🥩' },
];

export default function CommunityPage() {
  const [likedPosts, setLikedPosts] = useState<Set<string>>(new Set());

  const toggleLike = (id: string) => {
    setLikedPosts(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Header */}
      <div>
        <p style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-primary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>COMMUNITY</p>
        <h1>Health Community</h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: '0.3rem' }}>Share progress, ask questions, and learn from fellow health enthusiasts.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
        {/* Feed */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {COMMUNITY_POSTS.map(post => {
            const liked = likedPosts.has(post.id);
            return (
              <div key={post.id} className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                    <span style={{ fontSize: '1.5rem' }}>{post.avatar}</span>
                    <div>
                      <p style={{ fontWeight: 600 }}>{post.author}</p>
                      <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{post.time}</p>
                    </div>
                  </div>
                  <span style={{ padding: '0.3rem 0.8rem', borderRadius: 'var(--radius-xl)', fontSize: '0.75rem', fontWeight: 600, backgroundColor: post.tag === 'Expert Tip' ? 'var(--color-primary)' : 'var(--bg-main)', color: post.tag === 'Expert Tip' ? 'white' : 'var(--color-primary)' }}>{post.tag}</span>
                </div>
                <p style={{ lineHeight: 1.7, color: 'var(--text-main)', marginBottom: '1rem' }}>{post.content}</p>
                <div style={{ display: 'flex', gap: '1.5rem', paddingTop: '1rem', borderTop: '1px solid var(--border-light)' }}>
                  <button onClick={() => toggleLike(post.id)} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', background: 'none', border: 'none', cursor: 'pointer', color: liked ? '#ef4444' : 'var(--text-muted)', fontWeight: 500, fontSize: '0.85rem' }}>
                    <Heart size={16} fill={liked ? '#ef4444' : 'none'} /> {post.likes + (liked ? 1 : 0)}
                  </button>
                  <button style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', fontWeight: 500, fontSize: '0.85rem' }}>
                    <MessageSquare size={16} /> {post.comments}
                  </button>
                  <button style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', fontWeight: 500, fontSize: '0.85rem' }}>
                    <Share2 size={16} /> Share
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Sidebar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {/* Community Stats */}
          <div className="card">
            <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Users size={18} /> Community Stats</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Active Members</span>
                <span style={{ fontWeight: 700 }}>12,847</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Posts This Week</span>
                <span style={{ fontWeight: 700 }}>384</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Your Contributions</span>
                <span style={{ fontWeight: 700 }}>7</span>
              </div>
            </div>
          </div>

          {/* Active Challenges */}
          <div className="card">
            <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Award size={18} /> Active Challenges</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {CHALLENGES.map(ch => (
                <div key={ch.name}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                    <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>{ch.icon} {ch.name}</span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{ch.progress}/{ch.total}</span>
                  </div>
                  <div style={{ height: '6px', borderRadius: '3px', backgroundColor: 'var(--border-light)' }}>
                    <div style={{ height: '100%', borderRadius: '3px', backgroundColor: 'var(--color-primary)', width: `${(ch.progress / ch.total) * 100}%`, transition: 'width 0.3s ease' }} />
                  </div>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.3rem' }}>{ch.participants.toLocaleString()} participants</p>
                </div>
              ))}
            </div>
          </div>

          {/* Leaderboard */}
          <div className="card">
            <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><TrendingUp size={18} /> Top Contributors</h3>
            {[
              { name: 'Maya Chen', points: 2340, rank: 1 },
              { name: 'Jordan Kato', points: 1890, rank: 2 },
              { name: 'Alex Reyes', points: 1650, rank: 3 },
            ].map(u => (
              <div key={u.name} style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', padding: '0.6rem 0', borderBottom: '1px solid var(--border-light)' }}>
                <span style={{ fontWeight: 700, color: u.rank === 1 ? '#f59e0b' : 'var(--text-muted)', width: '20px' }}>#{u.rank}</span>
                <span style={{ flex: 1, fontWeight: 500 }}>{u.name}</span>
                <span style={{ fontSize: '0.85rem', color: 'var(--color-primary)', fontWeight: 600 }}>{u.points.toLocaleString()} pts</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
