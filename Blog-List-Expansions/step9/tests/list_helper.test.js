const { test, describe } = require('node:test')
const assert = require('node:assert')
const listHelper = require('../utils/list_helper')

test('dummy returns one', () => {
  const blogs = []
  const result = listHelper.dummy(blogs)
  assert.strictEqual(result, 1)
})

describe('total likes', () => {
  const listWithOneBlog = [
    {
      _id: '5a422aa71b54a676234d17f8',
      title: 'Go To Statement Considered Harmful',
      author: 'Edsger W. Dijkstra',
      url: 'https://homepages.cwi.nl/~storm/teaching/reader/Dijkstra68.pdf',
      likes: 5,
      __v: 0
    }
  ]

  const biggerList = [
    { title: 'a', author: 'x', url: 'x', likes: 1 },
    { title: 'b', author: 'y', url: 'y', likes: 3 },
    { title: 'c', author: 'z', url: 'z', likes: 2 },
  ]

  test('when list has only one blog, equals the likes of that', () => {
    const result = listHelper.totalLikes(listWithOneBlog)
    assert.strictEqual(result, 5)
  })

  test('of a bigger list is calculated correctly', () => {
    const result = listHelper.totalLikes(biggerList)
    assert.strictEqual(result, 6)
  })

  test('of empty list is zero', () => {
    const result = listHelper.totalLikes([])
    assert.strictEqual(result, 0)
  })
})

describe('favorite blog', () => {
  const blogs = [
    { title: 'a', author: 'Alice', url: 'x', likes: 3 },
    { title: 'b', author: 'Bob', url: 'y', likes: 7 },
    { title: 'c', author: 'Carol', url: 'z', likes: 2 },
  ]

  test('is the one with most likes', () => {
    const result = listHelper.favoriteBlog(blogs)
    assert.deepStrictEqual(result, { title: 'b', author: 'Bob', url: 'y', likes: 7 })
  })

  test('of a list with one blog is that blog', () => {
    const single = [{ title: 'a', author: 'Alice', url: 'x', likes: 5 }]
    const result = listHelper.favoriteBlog(single)
    assert.deepStrictEqual(result, { title: 'a', author: 'Alice', url: 'x', likes: 5 })
  })

  test('of empty list is null', () => {
    const result = listHelper.favoriteBlog([])
    assert.strictEqual(result, null)
  })
})

describe('most blogs', () => {
  const blogs = [
    { title: 'a', author: 'Alice', url: 'x', likes: 1 },
    { title: 'b', author: 'Bob', url: 'y', likes: 1 },
    { title: 'c', author: 'Alice', url: 'z', likes: 1 },
    { title: 'd', author: 'Alice', url: 'w', likes: 1 },
    { title: 'e', author: 'Bob', url: 'v', likes: 1 },
  ]

  test('author with most blogs is returned', () => {
    const result = listHelper.mostBlogs(blogs)
    assert.deepStrictEqual(result, { author: 'Alice', blogs: 3 })
  })

  test('of empty list is null', () => {
    const result = listHelper.mostBlogs([])
    assert.strictEqual(result, null)
  })
})

describe('most likes', () => {
  const blogs = [
    { title: 'a', author: 'Alice', url: 'x', likes: 4 },
    { title: 'b', author: 'Bob', url: 'y', likes: 10 },
    { title: 'c', author: 'Alice', url: 'z', likes: 6 },
    { title: 'd', author: 'Bob', url: 'w', likes: 2 },
  ]

  test('author with most total likes is returned', () => {
    const result = listHelper.mostLikes(blogs)
    assert.deepStrictEqual(result, { author: 'Bob', likes: 12 }) 
  })

  test('of empty list is null', () => {
    const result = listHelper.mostLikes([])
    assert.strictEqual(result, null)
  })
})