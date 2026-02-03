import React, { useState } from 'react';
import { Star, ThumbsUp, MessageCircle, X } from 'lucide-react';
import { REVIEWS_DATA } from '../constants';

const Reviews: React.FC = () => {
  const [reviews, setReviews] = useState(REVIEWS_DATA);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newReview, setNewReview] = useState({ author: '', rating: 5, content: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const review = {
      id: Date.now().toString(),
      author: newReview.author || 'Anonymous',
      rating: newReview.rating,
      content: newReview.content,
      date: new Date().toLocaleDateString(),
      title: "User Review",
      helpfulCount: 0
    };
    setReviews([review, ...reviews]);
    setIsModalOpen(false);
    setNewReview({ author: '', rating: 5, content: '' });
  };

  const calculateAverageRating = () => {
    if (reviews.length === 0) return 0;
    const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
    return (sum / reviews.length).toFixed(1);
  };

  return (
    <section id="reviews" className="py-24 bg-slate-900 text-white relative">
      <div className="absolute top-0 left-0 w-full h-20 bg-gradient-to-b from-white to-transparent opacity-5"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12">
          
          {/* Summary Column */}
          <div className="lg:col-span-4">
            <h2 className="font-display text-4xl font-bold mb-6">Customer<br/>Feedback</h2>
            <p className="text-slate-400 mb-8 text-lg">
              We value honest feedback from our community. While we strive for perfection, we listen to every voice to improve your experience.
            </p>
            
            <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
              <div className="flex items-center gap-4 mb-4">
                <span className="text-5xl font-display font-bold text-white">{calculateAverageRating()}</span>
                <div className="flex flex-col">
                  <div className="flex text-yellow-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={20} fill={i < Math.round(Number(calculateAverageRating())) ? "currentColor" : "none"} className={i >= Math.round(Number(calculateAverageRating())) ? "text-slate-600" : ""} />
                    ))}
                  </div>
                  <span className="text-sm text-slate-400">Based on {reviews.length} reviews</span>
                </div>
              </div>
              <button 
                onClick={() => setIsModalOpen(true)}
                className="w-full bg-burger-600 hover:bg-burger-700 text-white py-3 rounded-lg font-bold transition-colors shadow-lg"
              >
                Write a Review
              </button>
            </div>
          </div>

          {/* Reviews Grid */}
          <div className="lg:col-span-8 grid md:grid-cols-2 gap-6">
            {reviews.map((review) => (
              <div key={review.id} className="bg-slate-800 p-6 rounded-xl border border-slate-700 hover:border-slate-600 transition-colors flex flex-col">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-arctic-500 to-arctic-700 flex items-center justify-center font-bold text-white">
                      {review.author.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-bold text-white leading-none">{review.author}</h4>
                      <span className="text-xs text-slate-400">{review.date}</span>
                    </div>
                  </div>
                  <div className="flex text-yellow-500">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        size={14} 
                        fill={i < review.rating ? "currentColor" : "none"} 
                        className={i < review.rating ? "text-yellow-500" : "text-slate-600"}
                      />
                    ))}
                  </div>
                </div>

                <h5 className="font-bold text-lg mb-2 text-slate-200">"{review.title}"</h5>
                <p className="text-slate-400 text-sm mb-6 leading-relaxed flex-grow">
                  {review.content}
                </p>

                <div className="flex items-center gap-6 pt-4 border-t border-slate-700/50">
                  <button className="flex items-center gap-2 text-xs text-slate-500 hover:text-white transition-colors">
                    <ThumbsUp size={14} /> Helpful ({review.helpfulCount})
                  </button>
                  <button className="flex items-center gap-2 text-xs text-slate-500 hover:text-white transition-colors">
                    <MessageCircle size={14} /> Comment
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Write Review Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>
          <div className="bg-white rounded-2xl w-full max-w-md p-8 relative z-10 animate-fade-in-up">
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600"
            >
              <X size={24} />
            </button>
            
            <h3 className="font-display text-2xl font-bold text-slate-900 mb-6">Write a Review</h3>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Your Name</label>
                <input 
                  type="text" 
                  required
                  value={newReview.author}
                  onChange={(e) => setNewReview({...newReview, author: e.target.value})}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-arctic-500 focus:border-arctic-500 text-slate-900"
                  placeholder="John Doe"
                />
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Rating</label>
                <div className="flex space-x-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setNewReview({...newReview, rating: star})}
                      className="focus:outline-none transition-transform hover:scale-110"
                    >
                      <Star 
                        size={32} 
                        className={star <= newReview.rating ? "text-yellow-400 fill-yellow-400" : "text-slate-300"} 
                      />
                    </button>
                  ))}
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Review</label>
                <textarea 
                  required
                  rows={4}
                  value={newReview.content}
                  onChange={(e) => setNewReview({...newReview, content: e.target.value})}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-arctic-500 focus:border-arctic-500 text-slate-900"
                  placeholder="Tell us about your experience..."
                ></textarea>
              </div>
              
              <button 
                type="submit"
                className="w-full bg-burger-600 hover:bg-burger-700 text-white font-bold py-3 rounded-lg transition-colors shadow-md mt-2"
              >
                Submit Review
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};

export default Reviews;