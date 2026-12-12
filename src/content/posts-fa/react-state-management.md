---
title: مدیریت state در React؛ از Flux و Redux تا Zustand و Recoil
description: مسیر ابزارهای مدیریت state در React را مرور می‌کنیم و می‌بینیم هرکدام چه مشکلی را حل می‌کنند و کِی به کارمان می‌آیند.
date: 2026-12-12
tags: [React, مدیریت state, Redux, Zustand]
categories: [React]
lang: fa
---

_یه راهنمای مقدماتی؛ از اینکه مدیریت state چه مشکلی داره تا اینکه هر ابزار چرا به‌وجود اومد._

## مقدمه

اگه تازه با React آشنا شده باشی، احتمالاً `useState` برای نگه‌داشتن داده‌های یک کامپوننت کارت رو راه می‌اندازه. اما وقتی اپ بزرگ‌تر می‌شه، کم‌کم سؤال‌هایی پیش میاد: داده‌ای که چند کامپوننت لازم دارن رو کجا نگه داریم؟ چطور بفهمیم چی، کِی و چرا تغییر کرده؟

توی این مقاله سراغ ابزارهای مختلف مدیریت state می‌ریم؛ از Flux و Redux گرفته تا Redux Toolkit، Zustand و Recoil. می‌بینیم هرکدوم از کجا اومدن، چه فکری پشتشونه و چه فرقی با هم دارن.

## ۱. مشکل از کجا شروع می‌شه؟

### رد کردن prop از لایه‌های مختلف

فرض کن اطلاعات `user` توی کامپوننت `App` قرار داره، ولی `Avatar` که پنج لایه پایین‌تره هم بهش نیاز داره:

```
App
 └─ Layout
     └─ Sidebar
         └─ Profile
             └─ Avatar   ← اینجا به user نیاز داریم
```

برای رسوندن `user` به `Avatar` باید اون رو از همهٔ کامپوننت‌های میانی رد کنی؛ با اینکه خود اون کامپوننت‌ها اصلاً کاری باهاش ندارن. به این وضعیت می‌گن **prop drilling**.

### دو کامپوننت دور از هم، یک دادهٔ مشترک

فرض کن `ProductList` باید محصول رو به سبد خرید اضافه کنه و `Header` هم تعداد آیتم‌های سبد رو نشون بده. این دو کامپوننت parent-child مستقیم نیستن. پس state سبد خرید رو کجا بذاریم؟

### سخت شدن دنبال کردن تغییرات

وقتی چند state به هم وابسته‌ان و از جاهای مختلف تغییر می‌کنن، جواب دادن به سؤال «چرا مقدارش الان اینه؟» سخت می‌شه.

اینجا معمولاً دنبال یه جای مشترک برای نگه‌داشتن state می‌گردیم؛ جایی که کامپوننت‌ها بتونن بهش دسترسی داشته باشن و تغییراتش هم قابل دنبال کردن باشه.

## ۲. Flux؛ ایده از اینجا شروع شد

**Flux** یه الگوی معماریه، نه یه کتابخونه. Facebook حدود سال ۲۰۱۴ معرفیش کرد. مشکلی که با معماری‌های MVC داشتن این بود که داده از مسیرهای مختلف جریان پیدا می‌کرد و مدل‌ها و viewها توی زنجیره‌ای گیج‌کننده همدیگه رو به‌روزرسانی می‌کردن. یکی از باگ‌های معروفشون هم تعداد اشتباه پیام‌های خونده‌نشده بود؛ پیدا کردن دلیلش تقریباً غیرممکن شده بود.

Flux برای حل این مشکل از **جریان دادهٔ یک‌طرفه** استفاده می‌کنه:

```
Action → Dispatcher → Store → View
   ▲                            │
   └────────────────────────────┘
  (کاربر کاری می‌کند → Action جدید)
```

اجزای اصلی Flux اینان:

- **Action:** آبجکتی که می‌گه چه اتفاقی افتاده.
- **Dispatcher:** هاب مرکزی‌ای که actionها ازش رد می‌شن و Storeها توش ثبت می‌شن.
- **Store:** جایی برای نگه‌داشتن state و منطق تغییرش. توی Flux اصلی می‌تونیم چند Store داشته باشیم.
- **View:** کامپوننت‌های رابط کاربری که به Storeها گوش می‌دن و با تغییرشون دوباره رندر می‌شن.

قانون مهمش اینه که View مستقیم Store رو تغییر نمی‌ده. همه‌چیز از یک Action شروع می‌شه و همین باعث می‌شه بشه تغییرات رو دنبال کرد.

## ۳. Redux؛ Flux ساده‌تر و سخت‌گیرانه‌تر

Redux از Flux الهام گرفته، اما پیاده‌سازی دقیق Flux نیست. سه اصل اصلی داره:

1. **یک منبع حقیقت:** کل state اپ توی یک درخت آبجکت داخل یک Store نگه‌داری می‌شه.
2. **state فقط‌خواندنیه:** برای تغییرش باید یک action بفرستیم.
3. **تغییر state با تابع خالص انجام می‌شه:** به این تابع می‌گیم **reducer**. state قبلی و action رو می‌گیره و state جدید رو برمی‌گردونه.

### اجزای Redux

```js
// Action
{ type: 'counter/incremented', payload: 1 }

// Reducer (تابع خالص؛ state قدیمی را mutate نمی‌کند)
function counterReducer(state = { value: 0 }, action) {
  switch (action.type) {
    case 'counter/incremented':
      return { value: state.value + 1 };
    case 'counter/decremented':
      return { value: state.value - 1 };
    default:
      return state;
  }
}

// Store و Dispatch
const store = createStore(counterReducer);
store.dispatch({ type: 'counter/incremented' });
```

Reducer نباید state قبلی رو دستکاری کنه؛ باید یک آبجکت جدید برگردونه. این‌طوری Redux می‌تونه با مقایسهٔ reference بفهمه چیزی تغییر کرده یا نه.

### Flux اصلی و Redux چه فرقی دارن؟

| ویژگی            | Flux (Facebook)                                  | Redux                                    |
| ---------------- | ------------------------------------------------ | ---------------------------------------- |
| تعداد Store      | چند Store                                        | فقط یک Store                             |
| Dispatcher       | یک هاب مرکزی جدا                                 | ندارد؛ `dispatch` تابعی از Store است     |
| نحوهٔ تغییر state | هر Store منطق خودش را دارد و می‌تواند mutate کند | فقط reducerهای خالص                      |
| وابستگی Storeها  | با `waitFor` به هم وابسته می‌شدند                | چون Store واحد است، این پیچیدگی را ندارد |

در نتیجه، تغییرات توی Redux قابل پیش‌بینی‌ترن و تست کردن reducerها هم ساده‌تره. Redux DevTools هم امکان time-travel می‌ده؛ یعنی می‌تونی تغییرات state رو قدم‌به‌قدم ببینی.

## ۴. Redux Toolkit؛ Redux با دردسر کمتر

Redux خام boilerplate زیادی داشت: باید action typeها و action creatorها رو دستی تعریف می‌کردی، reducerها رو immutable می‌نوشتی و Store و middlewareها رو هم جدا تنظیم می‌کردی. اگه موقع نوشتن reducer، spread رو فراموش می‌کردی، ممکن بود یه باگ پنهان درست بشه.

برای همین تیم Redux، **Redux Toolkit (RTK)** رو ساخت. حالا RTK روش رسمی و پیشنهادی برای نوشتن Reduxه.

### `configureStore`

این تابع جایگزین `createStore` می‌شه و thunk و Redux DevTools رو خودش فعال می‌کنه:

```js
const store = configureStore({
  reducer: { todos: todosReducer, counter: counterReducer },
});
```

### `createSlice`؛ بخش اصلی RTK

`createSlice`، action typeها، action creatorها و reducer رو یک‌جا می‌سازه. چون از کتابخونهٔ **Immer** استفاده می‌کنه، کد رو طوری می‌نویسی که انگار مستقیم state رو تغییر می‌دی؛ اما پشت صحنه تغییر immutable انجام می‌شه:

```js
const todosSlice = createSlice({
  name: 'todos',
  initialState: [],
  reducers: {
    added: (state, action) => {
      state.push({ id: action.payload.id, text: action.payload.text, done: false });
    },
    toggled: (state, action) => {
      const todo = state.find((t) => t.id === action.payload);
      if (todo) todo.done = !todo.done;
    },
  },
});

export const { added, toggled } = todosSlice.actions;
export default todosSlice.reducer;
```

### `createAsyncThunk`

برای کارهای async مثل درخواست API به کار میاد. سه action با اسم‌های `pending`، `fulfilled` و `rejected` می‌سازه تا لازم نباشه وضعیت loading و خطا رو از صفر مدیریت کنیم:

```js
export const fetchTodos = createAsyncThunk('todos/fetch', async () => {
  const response = await fetch('/api/todos');
  return response.json();
});
```

### استفاده از Redux توی React

```jsx
function TodoList() {
  const todos = useSelector((state) => state.todos); // خواندن از store
  const dispatch = useDispatch(); // فرستادن action

  return (
    <div>
      {todos.map((todo) => (
        <div key={todo.id} onClick={() => dispatch(toggled(todo.id))}>
          {todo.text} {todo.done ? '✅' : ''}
        </div>
      ))}
    </div>
  );
}
```

`useSelector` می‌گه کدوم بخش از Store رو لازم داری. اگه همون بخش تغییر کنه، کامپوننت دوباره رندر می‌شه. با این روش، هر کامپوننتی توی هر عمقی می‌تونه بدون prop drilling به داده دسترسی داشته باشه.

## ۵. Zustand؛ ساده‌ترش کنیم

حتی با RTK هم برای کارهای ساده ممکنه setup زیادی لازم داشته باشیم:

- **تنظیمات برای کار ساده:** برای چیزی مثل باز و بسته بودن یک modal باید slice و `configureStore` و `<Provider>` بسازی و از `useSelector` و `useDispatch` استفاده کنی.
- **مفاهیم زیاد:** باید با action، reducer، dispatch، selector، Immer و middleware آشنا باشی.
- **رندر اضافه:** اگه selector رو دقیق ننویسی، ممکنه کامپوننت بی‌دلیل دوباره رندر بشه.
- **نیاز به Provider:** استفاده از state بیرون از درخت React رو سخت‌تر می‌کنه.

**Zustand** (به آلمانی یعنی «وضعیت») می‌گه مدیریت state رو تا جای ممکن ساده نگه داریم. خبری از Provider، action، reducer یا dispatch نیست:

```js
import { create } from 'zustand';

const useCounterStore = create((set) => ({
  count: 0,
  increment: () => set((state) => ({ count: state.count + 1 })),
  decrement: () => set((state) => ({ count: state.count - 1 })),
}));

function Counter() {
  const count = useCounterStore((state) => state.count);
  const increment = useCounterStore((state) => state.increment);
  return <button onClick={increment}>{count}</button>;
}
```

### Zustand هم Flux حساب می‌شه؟

نه، نه به‌طور کامل. توی Zustand هنوز تغییر state از یک مسیر کنترل‌شده یعنی `set` انجام می‌شه و کامپوننت‌ها به Store گوش می‌دن؛ اما بخش‌های دیگهٔ Flux حذف شدن:

| مفهوم Flux/Redux                         | در Zustand                       |
| ---------------------------------------- | -------------------------------- |
| Action با `{type, payload}`              | ندارد؛ مستقیم تابع را صدا می‌زنی |
| Reducer                                  | ندارد؛ فقط `set`                 |
| Dispatcher                               | ندارد                            |
| Provider اجباری                          | ندارد؛ هوک را import می‌کنی      |
| جدا بودن «چه شد» از «چطور state عوض شود» | از بین رفته                      |

```
Flux (پیچیده، چند Store + Dispatcher)
   ▼
Redux (یک Store + Reducer خالص + Action)
   ▼
Zustand (یک Store + تابع set)
```

## ۶. رندر چطور کار می‌کنه؟

برای فهمیدن رندر توی Redux و Zustand، این نکته مهمه:

> کامپوننت فقط وقتی دوباره رندر می‌شه که **خروجی selector خودش** تغییر کنه؛ نه هر بار که هر بخشی از state عوض می‌شه.

فرض کن توی Store سه state به اسم‌های `count`، `name` و `theme` داریم و این چهار کامپوننت:

- **CounterDisplay** فقط `state.count` رو انتخاب می‌کنه.
- **UserCard** فقط `state.name` رو انتخاب می‌کنه.
- **ThemeIndicator** فقط `state.theme` رو انتخاب می‌کنه.
- **DebugPanel** کل state رو انتخاب می‌کنه.

نتیجه این می‌شه:

- اگه `count` عوض بشه، فقط CounterDisplay و DebugPanel رندر می‌شن.
- اگه `name` عوض بشه، فقط UserCard و DebugPanel رندر می‌شن.
- اگه `theme` عوض بشه، فقط ThemeIndicator و DebugPanel رندر می‌شن.

```js
// فقط وقتی count عوض شود رندر می‌شود
const count = useCounterStore((state) => state.count);

// با هر تغییری در store رندر می‌شود
const wholeState = useCounterStore((state) => state);
```

پس اگه selector خیلی کلی باشه، مثل DebugPanel، با هر تغییری توی Store رندر اتفاق می‌افته؛ حتی اگه اون تغییر به کامپوننت ربطی نداشته باشه. برای همین **دقیق نوشتن selector** یکی از راه‌های مهم بهینه کردن رندر توی Redux و Zustandه.

## ۷. Recoil؛ مدل اتمی

### مشکل Context API

React خودش Context API رو داره و باهاش می‌شه مشکل prop drilling رو حل کرد. اما سه محدودیت هم داره:

1. هر تغییری می‌تونه باعث رندر دوبارهٔ درخت زیر Provider بشه؛ راهی نداری که مثلاً فقط با تغییر `name` رندر اتفاق بیفته.
2. برای چند state جدا باید چند Provider توی هم بسازی؛ چیزی که بهش می‌گن Provider Hell.
3. ابزار داخلی‌ای برای state پویا و async نداره.

### راه‌حل Recoil

Facebook حدود سال ۲۰۲۰ Recoil رو معرفی کرد. به‌جای نگه‌داشتن همه‌چیز توی یک آبجکت بزرگ، state رو به بخش‌های کوچک و مستقل به اسم **atom** تقسیم می‌کنه:

```js
const counterState = atom({
  key: 'counterState', // باید در کل اپ یکتا باشد
  default: 0,
});

function Counter() {
  const [count, setCount] = useRecoilState(counterState);
  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}
```

هر کامپوننتی که به یک atom گوش بده، فقط وقتی همون atom تغییر کنه دوباره رندر می‌شه.

**Selector** مقداریه که از یک یا چند atom به دست میاد. خودش هم قابل subscribe کردنه و cache می‌شه. می‌تونه async باشه و با Suspense کار کنه:

```js
const doubledCountState = selector({
  key: 'doubledCountState',
  get: ({ get }) => get(counterState) * 2,
});

const userQuery = selector({
  key: 'userQuery',
  get: async ({ get }) => {
    const id = get(userIdState);
    const response = await fetch(`/api/users/${id}`);
    return response.json();
  },
});
```

### Recoil هم Flux حساب می‌شه؟

نه. مدل ذهنی Recoil بیشتر شبیه یک **گراف وابستگی**ه؛ مثل spreadsheet که atomها ورودی‌ان و selectorها فرمول‌هایی هستن که از روی اون ورودی‌ها محاسبه می‌شن. توی Recoil خبری از Action، Reducer یا Dispatcher نیست.

### وضعیت فعلی Recoil

طبق منابعی که بررسی شده، **Meta مخزن Recoil رو اوایل ۲۰۲۵ آرشیو کرده** و دیگه نسخهٔ جدید معناداری براش منتشر نمی‌شه. جایگزینی که همون مدل atomic رو دنبال می‌کنه **Jotai**ه؛ بدون نیاز به `key` دستی و سازگارتر با React 19. پس برای پروژهٔ جدید، Jotai انتخاب بهتری از Recoilه.

از دلایلی که برای کنار گذاشته شدن Recoil مطرح شده می‌شه به کند شدن توسعه، پیچیدگی نسبی API (از جمله مدیریت keyهای یکتا) و تغییر تمرکز Meta اشاره کرد.

## ۸. جمع‌بندی و مقایسه

| ویژگی         | Redux Toolkit                | Zustand             | Recoil                     |
| ------------- | ---------------------------- | ------------------- | -------------------------- |
| مدل ذهنی      | Store مرکزی + Action/Reducer | Store ساده با `set` | شبکهٔ atom و selector       |
| کنترل رندر    | selector دقیق                | selector دقیق       | خودکار؛ هر atom مستقل است  |
| async         | `createAsyncThunk`           | دستی                | selector async با Suspense |
| Provider      | لازم (`<Provider>`)          | لازم نیست           | لازم (`<RecoilRoot>`)      |
| رابطه با Flux | نسخهٔ ساده‌شدهٔ Flux           | فقط مفهوم Store     | تقریباً بی‌ربط              |
| وضعیت         | فعال و پرکاربرد              | فعال و در حال رشد   | آرشیوشده؛ جایگزین: Jotai   |

### کِی کدوم رو انتخاب کنیم؟

- اگه state فقط توی یک کامپوننته یا چند فرزند نزدیک به هم ازش استفاده می‌کنن: `useState` یا `useReducer` ساده.
- اگه چند کامپوننت دور از هم به داده نیاز دارن و اپ کوچیکه: Context API یا Zustand.
- اگه اپ بزرگه، stateها زیاد و به‌هم‌وابسته‌ان، تیم بزرگه و دیباگ دقیق لازم داری: **Redux Toolkit**.
- اگه پروژه کوچیک تا متوسطه و می‌خوای سریع جلو بری: **Zustand**.
- اگه مدل atomic رو دوست داری: **Jotai**، نه Recoil.

اگه بخوام مسیر رو خیلی خلاصه کنم: Flux ایدهٔ جریان یک‌طرفه رو آورد، Redux اون رو قابل پیش‌بینی‌تر کرد، RTK از boilerplate کم کرد، Zustand مدیریت state رو ساده‌تر کرد و Recoil و Jotai هم سراغ مدل atomها رفتن. هیچ‌کدوم همیشه بهترین انتخاب نیست؛ باید ببینیم اندازهٔ پروژه، تیم و نیازمون به ساختار چقدره.
