import test from 'ava'
import Service from '../../src/service.js'
import Store from '../../src/store.js'

test('without name', async t => {
  const service = new Service(Store.in_memory())
  const {id} = await service.execute('set_goal', {})

  const answer = await service.answer('goal', {id})
  t.like(answer, {
    id,
    name: undefined
  })
})

test('with name', async t => {
  const service = new Service(Store.in_memory())
  const {id} = await service.execute('set_goal', {
    name: 'foo'
  })

  const answer = await service.answer('goal', {id})
  t.like(answer, {
    id,
    name: 'foo'
  })
})
