import test from 'ava'
import Service from '#src/service.js'
import Store from '#src/store.js'

test('contained tag', async t => {
  const service = new Service(Store.in_memory())
  const one = await service.execute('add_project', {
    tags: ['foo', 'bar']
  })
  await service.execute('add_project', {
    tags: ['bar']
  })

  const answer = await service.answer('list', {
    tags: { $has: 'foo' }
  })
  t.like(answer, [
    one,
    undefined
  ])
})

test('contains all tags', async t => {
  const service = new Service(Store.in_memory())
  const one = await service.execute('add_project', {
    tags: ['foo', 'bar']
  })
  await service.execute('add_project', {
    tags: ['bar']
  })

  const answer = await service.answer('list', {
    tags: { $and: [{ $has: 'foo' }, { $has: 'bar' }] }
  })
  t.like(answer, [
    one,
    undefined
  ])
})

test('contains either tag', async t => {
  const service = new Service(Store.in_memory())
  const one = await service.execute('add_project', {
    tags: ['foo']
  })
  const two = await service.execute('add_project', {
    tags: ['bar']
  })

  const answer = await service.answer('list', {
    tags: { $or: [{ $has: 'foo' }, { $has: 'bar' }] }
  })
  t.like(answer, [
    one,
    two,
    undefined
  ])
})

test('does not contain tag', async t => {
  const service = new Service(Store.in_memory())
  const one = await service.execute('add_project', {
    tags: ['foo']
  })
  await service.execute('add_project', {
    tags: ['bar']
  })

  const answer = await service.answer('list', {
    tags: { $not: { $has: 'bar' } }
  })
  t.like(answer, [
    one,
    undefined
  ])
})