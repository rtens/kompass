import test from 'ava'
import Service from '../../../src/service.js'
import Store from '../../../src/store.js'

test('with invalid start date', async t => {
  const service = new Service(Store.in_memory())

  await t.throwsAsync(
    service.execute('add_project', {
      start: 'not a date'
    }),
    {
      instanceOf: RangeError,
      message: 'Invalid time value'
    })
})

test('with invalid due date', async t => {
  const service = new Service(Store.in_memory())

  await t.throwsAsync(
    service.execute('add_project', {
      due: 'not a date'
    }),
    {
      instanceOf: RangeError,
      message: 'Invalid time value'
    })
})