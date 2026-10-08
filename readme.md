# Compass

A simple tool to help you reach your goals.

- Where am I?
- Where do I want to get?
- How can I get there?


## Messages

### Map

#### Goal Map?
```
span: ?Span
  amount: number
  unit: hour|day|week|month|year
extended: true|false
```
Answer
```
goals: [Goal?Answer]
relations: [Relation?Answer]
targets: ?[Target?Answer]
signals: ?[Signal?Answer]
metrics: ?[Metric?Answer]
```


### Goal

#### Set Goal!
```
name: ?string
```

Answer
```
id: string
```

#### Rename Goal!
```
id: string
name: string
```

#### Comment Goal!
```
id: string
comment: ?string
```

#### Remove Goal!
```
id: string
```

#### Goal?
```
id: string
span: ?Span
```
Answer
```
id: string
name: ?string
comment: ?string
values: [{ at: date, value: number }]
status: bad|ok|good|great|on_track
```


### Relation

#### Add Relation!
```
type: requirement|contribution|progress
indicator_id: string
goal_id: string
```
Answer
```
id: string
```

#### Comment Relation!
```
id: string
comment: ?string
```

#### Remove Relation!
```
id: string
```

#### Relation?
```
id: string
```
Answer

```
id: string
type: requirement|contribution|progress
indicator_id: string
goal_id: string
comment: ?string
```


### Target

#### Set Target!
```
name: string
```
Answer
```
id: string
```

#### Attach Signal!
```
id: string
signal_id: string
```

#### Reset Target!
```
id: string
good: number
bad: number
```

#### Rename Target!
```
id: string
name: string
```

#### Comment Target!
```
id: string
comment: ?string
```

#### Target?
```
id: string
```
Answer
```
id: string
name: ?string
comment: ?string
signal_id: ?string
good: ?number
bad: ?number
values: [{ at: date, value: number }]
status: bad|ok|good|great|on_track
```


### Signal

#### Add Signal!
```
type: delayed|derived|smooth
name: ?string
```
Answer
```
id: string
```

#### Add Signal input!
```
id: string
signal_id: string
```

#### Remove Signal input!
```
id: string
signal_id: string
```

#### Define Signal!
```
id: string
property: string
value: string
```

#### Rename Signal!
```
id: string
name: ?string
```

#### Comment Signal!
```
id: string
comment: ?string
```

#### Signal?
```
id: string
span: ?Span
```
Answer
```
id: string
name: ?string
comment: ?string
properties: [{ name: string, value: string }]
values: [{ at: date, value: number }]
```


### Metric

#### Add Metric!
```
name: ?string
```
Answer
```
id: string
```

#### Set Metric period!
```
id: string
period: ?Span
```

#### Rename Metric!
```
id: string
name: ?string
```

#### Comment Metric!
```
id: string
comment: ?string
```

#### Measure Value!
```
id: string
at: date
value: number
```

#### Metric?
```
id: string
span: ?Span
```
Answer
```
id: string
name: ?string
comment: ?string
period: ?Span
due: true|false
values: [{ at: date, value: number }]
```

#### Due Metrics?
Answer
```
[Metric?Answer]
```



## Domain Model

### Signal
- id: string
- name: string
- comment: ?string
- values(from, until): [{date, value}]

### Indicator: Signal
- status(): bad|ok|good|great|on_track

### Goal: Indicator
- base: [Relation]
- purpose: [Relation]

### Relation
- type: requirement|contribution|progress
- comment: ?string
- Indicator
- Goal

### Target: Indicator
- Signal
- good: number
- bad: number

### Metric: Signal
- period: Span
- is_due(): Date
- measure(value, at)

### Delayed: Signal
- input: Signal
- delay: Span

### Smooth: Signal
- input: Signal
- window: Span

### Derived: Signal
- inputs: [Signal]
- formula: string

### Span
- amount
- unit: hour|day|week|month|year
- seconds()