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
    tags: { $all: ['foo', 'bar'] }
  })
  t.like(answer, [
    one,
    undefined
  ])
})