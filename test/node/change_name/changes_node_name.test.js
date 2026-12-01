import test from 'ava'
import Service from '#src/service.js'
import Store from '#src/store.js'

test('different name', async t => {
  const service = new Service(Store.in_memory())
  const one = await service.execute('add_project', {
    name: 'foo'
  })
  await service.execute('change_name', {
    id: one.id,
    name: 'bar'
  })

  const answer = await service.answer('list')
  t.like(answer, [{
    id: one.id,
    name: 'bar'
  }])
})
