const dummy = (blogs) => {
  return 1
}

const totalLikes = (blogs) => {
  return blogs.reduce((sum, blog) => sum + blog.likes, 0)
}

const favoriteBlog = (blogs) => {
  if (blogs.length === 0) return null

  return blogs.reduce((favorite, blog) => {
    return blog.likes > favorite.likes ? blog : favorite
  })
}

const mostBlogs = (blogs) => {
  if (blogs.length === 0) return null

  const counts = {}
  blogs.forEach(blog => {
    counts[blog.author] = (counts[blog.author] || 0) + 1
  })

  const topAuthor = Object.keys(counts).reduce((a, b) =>
    counts[a] >= counts[b] ? a : b
  )

  return { author: topAuthor, blogs: counts[topAuthor] }
}

const mostLikes = (blogs) => {
  if (blogs.length === 0) return null

  const likesPerAuthor = {}
  blogs.forEach(blog => {
    likesPerAuthor[blog.author] = (likesPerAuthor[blog.author] || 0) + blog.likes
  })

  const topAuthor = Object.keys(likesPerAuthor).reduce((a, b) =>
    likesPerAuthor[a] >= likesPerAuthor[b] ? a : b
  )

  return { author: topAuthor, likes: likesPerAuthor[topAuthor] }
}

module.exports = { dummy, totalLikes, favoriteBlog, mostBlogs, mostLikes }