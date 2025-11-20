import { MessageSquare, Users, ThumbsUp, Reply } from 'lucide-react'

const Forum = () => {
  const posts = [
    {
      id: 1,
      title: 'Best practices for organic avocado farming?',
      author: 'John Farmer',
      role: 'farmer',
      replies: 12,
      likes: 24,
      hasExpertReply: true,
    },
    {
      id: 2,
      title: 'Market demand forecast for Q2 2024',
      author: 'Dr. Smith',
      role: 'expert',
      replies: 8,
      likes: 35,
      hasExpertReply: true,
    },
  ]

  return (
    <div className="animate-fade-in">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-heading font-bold text-text-primary mb-2">
            Community Forum
          </h1>
          <p className="text-text-secondary">
            Connect with farmers and experts
          </p>
        </div>
        <button className="btn-primary">
          New Discussion
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          {posts.map((post) => (
            <div key={post.id} className="card-hover cursor-pointer group">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center flex-shrink-0">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-heading font-bold text-text-primary mb-1 group-hover:text-accent transition-colors">
                    {post.title}
                  </h3>
                  <div className="flex items-center gap-3 text-sm text-text-secondary mb-3">
                    <span>{post.author}</span>
                    <span className={`badge ${post.role === 'expert' ? 'badge-info' : 'badge'}`}>
                      {post.role}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-text-tertiary">
                    <div className="flex items-center gap-1">
                      <Reply className="w-4 h-4" />
                      <span>{post.replies} replies</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <ThumbsUp className="w-4 h-4" />
                      <span>{post.likes}</span>
                    </div>
                    {post.hasExpertReply && (
                      <span className="badge badge-success">Expert Answered</span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-4">
          <div className="card">
            <h3 className="font-heading font-bold text-text-primary mb-4">
              Forum Stats
            </h3>
            <div className="space-y-3">
              <div>
                <div className="text-2xl font-heading font-bold text-text-primary">245</div>
                <div className="text-sm text-text-secondary">Total Discussions</div>
              </div>
              <div>
                <div className="text-2xl font-heading font-bold text-text-primary">1.2k</div>
                <div className="text-sm text-text-secondary">Replies</div>
              </div>
              <div>
                <div className="text-2xl font-heading font-bold text-text-primary">48</div>
                <div className="text-sm text-text-secondary">Active Experts</div>
              </div>
            </div>
          </div>

          <div className="card">
            <h3 className="font-heading font-bold text-text-primary mb-4">
              Popular Topics
            </h3>
            <div className="flex flex-wrap gap-2">
              {['Organic Farming', 'Pest Control', 'Market Prices', 'Irrigation'].map((topic) => (
                <span key={topic} className="badge badge-info">
                  {topic}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Forum
