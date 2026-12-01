import Service from '#src/service.js'
import Store from '#src/store.js'
import test from 'ava'

test('without name', async t => {
  const service = new Service(Store.in_memory())
  const one = await service.execute('add_action', {})

  const actions = await service.answer('list')
  t.like(actions, [{
    id: one.id,
    $type: 'action',
    name: undefined
  }, undefined])
})

test('with name', async t => {
  const service = new Service(Store.in_memory())
  const one = await service.execute('add_action', {
    name: 'foo'
  })

  const actions = await service.answer('list')
  t.like(actions, [{
    id: one.id,
    $type: 'action',
    name: 'foo'
  }, undefined])
})

test('without tags', async t => {
  const service = new Service(Store.in_memory())
  const { id } = await service.execute('add_action', {})

  const answer = await service.answer('list')
  t.like(answer, [{
    id,
    $type: 'action',
    tags: []
  }])
})

test('with tags', async t => {
  const service = new Service(Store.in_memory())
  const { id } = await service.execute('add_action', {
    tags: ['one', 'two', 'tre']
  })

  const answer = await service.answer('list')
  t.like(answer, [{
    id,
    $type: 'action',
    tags: ['one', 'two', 'tre']
  }])
})

test('without start or due dates', async t => {
  const service = new Service(Store.in_memory())
  const { id } = await service.execute('add_action', {})

  const answer = await service.answer('list')
  t.like(answer, [{
    id,
    $type: 'action',
    start: undefined,
    due: undefined
  }])
})

test('with start and due dates', async t => {
  const service = new Service(Store.in_memory())
  const { id } = await service.execute('add_action', {
    start: '2011-12-13',
    due: '2012-01-01'
  })

  const answer = await service.answer('list')
  t.like(answer, [{
    id,
    $type: 'action',
    start: '2011-12-13',
    due: '2012-01-01'
  }])
})
