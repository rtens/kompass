import test from 'ava'
import Service from '#src/service.js'
import Store from '#src/store.js'

test('no date', async t => {
  const service = new Service(Store.in_memory())
  const one = await service.execute('add_project', {})
  const two = await service.execute('add_project', {
    start: '2011-12-13'
  })

  const answer = await service.answer('list', {
    start: null
  })
  t.like(answer, [{
    id: one.id
  }, undefined])
})

test('same date', async t => {
  const service = new Service(Store.in_memory())
  const one = await service.execute('add_project', {
    start: '2000-11-22'
  })
  const two = await service.execute('add_project', {
    start: '2011-12-13'
  })

  const answer = await service.answer('list', {
    start: '2000-11-22'
  })
  t.like(answer, [{
    id: one.id
  }, undefined])
})

test('before date', async t => {
  const service = new Service(Store.in_memory())
  const one = await service.execute('add_project', {
    start: '2011-12-12'
  })
  const two = await service.execute('add_project', {
    start: '2011-12-13'
  })

  const answer = await service.answer('list', {
    start: { $less: '2011-12-13' }
  })
  t.like(answer, [{
    id: one.id
  }, undefined])
})

test('after date', async t => {
  const service = new Service(Store.in_memory())
  const one = await service.execute('add_project', {
    start: '2011-12-12'
  })
  const two = await service.execute('add_project', {
    start: '2011-12-13'
  })

  const answer = await service.answer('list', {
    start: { $greater: '2011-12-12' }
  })
  t.like(answer, [{
    id: two.id
  }, undefined])
})
