import test from 'ava'
import Service from '#src/service.js'
import Store from '#src/store.js'

test('invalid date', async t => {
  const service = new Service(Store.in_memory())
  const one = await service.execute('add_project', {})

  await t.throwsAsync(
    service.execute('set_start', {
      id: one.id,
      start: 'not a date'
    }),
    {
      instanceOf: RangeError,
      message: 'Invalid time value'
    })
})
