import test from 'ava'
import Service from '#src/service.js'
import Store from '#src/store.js'

test('without start date', async t => {
  const service = new Service(Store.in_memory())
  const one = await service.execute('add_project', {})
  await service.execute('set_start', {
    id: one.id,
    start: '2011-12-13'
  })

  t.like(await service.answer('list'), [{
    id: one.id,
    start: '2011-12-13'
  }])
})

test('with start date', async t => {
  const service = new Service(Store.in_memory())
  const one = await service.execute('add_project', {
    start: '2013-12-11'
  })
  await service.execute('set_start', {
    id: one.id,
    start: '2011-12-13'
  })

  t.like(await service.answer('list'), [{
    id: one.id,
    start: '2011-12-13'
  }])
})