import test from 'ava'
import Service from '#src/service.js'
import Store from '#src/store.js'

test('duplicate', async t => {
  const service = new Service(Store.in_memory())
  const one = await service.execute('add_project', {
    tags: ['foo', 'bar']
  })
  await service.execute('add_tag', {
    id: one.id,
    tag: 'foo'
  })

  const answer = await service.answer('list')
  t.like(answer, [{
    id: one.id,
    tags: ['foo', 'bar', undefined]
  }])
})
