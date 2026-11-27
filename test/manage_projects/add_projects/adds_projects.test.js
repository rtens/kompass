import test from 'ava'
import Service from '../../../src/service.js'
import Store from '../../../src/store.js'

test('without name', async t => {
  const service = new Service(Store.in_memory())
  const { id } = await service.execute('add_project', {})

  const answer = await service.answer('list')
  t.like(answer, [{
    id,
    $type: 'project',
    name: undefined
  }])
})

test('with name', async t => {
  const service = new Service(Store.in_memory())
  const { id } = await service.execute('add_project', {
    name: 'foo'
  })

  const answer = await service.answer('list')
  t.like(answer, [{
    id,
    $type: 'project',
    name: 'foo'
  }])
})

test('without tags', async t => {
  const service = new Service(Store.in_memory())
  const { id } = await service.execute('add_project', {})

  const answer = await service.answer('list')
  t.like(answer, [{
    id,
    $type: 'project',
    tags: []
  }])
})

test('with tags', async t => {
  const service = new Service(Store.in_memory())
  const { id } = await service.execute('add_project', {
    tags: ['one', 'two', 'tre']
  })

  const answer = await service.answer('list')
  t.like(answer, [{
    id,
    $type: 'project',
    tags: ['one', 'two', 'tre']
  }])
})

test('without start or due dates', async t => {
  const service = new Service(Store.in_memory())
  const { id } = await service.execute('add_project', {})

  const answer = await service.answer('list')
  t.like(answer, [{
    id,
    $type: 'project',
    start: undefined,
    due: undefined
  }])
})

test('with start and due dates', async t => {
  const service = new Service(Store.in_memory())
  const { id } = await service.execute('add_project', {
    start: '2011-12-13',
    due: '2012-01-01'
  })

  const answer = await service.answer('list')
  t.like(answer, [{
    id,
    $type: 'project',
    start: '2011-12-13',
    due: '2012-01-01'
  }])
})

