import React from 'react'

function VedioCard({ video }) {
    if (!video) return null;
    console.log(video);
    
    const { snippet, statistics } = video;
    const { title, channelTitle, publishedAt } = snippet;
    const { viewCount, likeCount } = statistics;
  return (
    <div className='bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300'>
      <div className='p-4'>
        <h2 className='text-xl font-bold text-white mb-2'>{title}</h2>
        <p className='text-gray-400 mb-2'>By {channelTitle}</p>
        <p className='text-gray-500 text-sm mb-2'>{publishedAt}</p>
        <div className='flex justify-between text-gray-400'>
          <span>Views: {viewCount}</span>
          <span>Likes: {likeCount}</span>
        </div>
      </div>
    </div>
  )
}

export default VedioCard