# NOVA Admin

> پنل مدیریت فروشگاه NOVA با React، Vite و TypeScript. ورود با نام کاربری و رمز، مدیریت محصولات و کاربران، دو زبانه (فارسی و انگلیسی) و تم روشن و تیره. (چالش فنی Frontend)

NOVA Admin is the admin panel of a small online shop. It is built with React, Vite and
TypeScript. All data comes from the public [FakeStoreAPI](https://fakestoreapi.com).
This is the first project of a frontend technical challenge. The second one is
**NOVA Store**: `<link-to-nova-store-repo>`.

## Demo login

The login uses the test users of FakeStoreAPI. They are public and written in the
API documentation, so they are not secrets.

| Username | Password |
|---|---|
| `mor_2314` | `83r5^_` |
| `johnd` | `m38rmF$` |

Tip: switch your keyboard to English before typing the password. It has special
characters.

## Tech stack

React · Vite · TypeScript · React Router · Redux Toolkit · Axios ·
styled-components · Formik + Yup · react-icons · Vazirmatn font
(`@fontsource-variable/vazirmatn`)

## Features

**Required by the brief**

- [x] Login with username and password (`POST /auth/login`)
- [x] Token saved and sent with every request (Axios interceptor)
- [x] Protected routes (redirect to `/login` without a token) and logout
- [x] Products list from the API (image, title, price, category)
- [x] Product search
- [x] Loading, error and empty states (products and users)
- [x] Create product form (Formik + Yup) with success and error messages
- [x] New product appears in the current list after saving
- [x] Users list from the API (name, username, email, phone)
- [x] User search
- [x] Create user form (Formik + Yup) with success and error messages
- [x] New user appears in the current list after saving
- [x] Persian and English dictionary with RTL and LTR
- [x] Light and dark theme
- [x] Language and theme buttons (they work and are remembered after a refresh)
- [x] Axios instance with centralized error handling
- [x] Redux Toolkit for global state

**Extra (not required)**

- [x] Product details in a modal
- [x] Delete product with a confirmation modal
- [x] Pagination for products (4 per page) and users (5 per page)
- [x] Users list kept in a Redux slice (`createAsyncThunk`)
- [x] Settings page with theme and language choices (shares the same Redux state as the sidebar buttons)

## Getting started

### Requirements

- Node.js 20.19 or newer
- npm

### Install and run

```bash
git clone <repo-url>
cd nova-admin
cp .env.example .env
npm install
npm run dev
```

On Windows CMD, use `copy .env.example .env`. The app opens at http://localhost:5173.

### Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Check types and create a production build |
| `npm run preview` | Preview the production build |
| `npm run lint` | Check the code |

### Environment variables

| Name | Meaning | Example |
|---|---|---|
| `VITE_API_BASE_URL` | Address of the API | `https://fakestoreapi.com` |

Restart the dev server after you change `.env`. Variables that start with `VITE_`
are visible in the browser, so no secrets are stored in them.

## Project structure

```
src/
├── assets/          images
├── components/      parts of the pages (layout, products, users)
├── dictionary/      Persian and English texts
├── modals/          modal contents (add product, add user, product details, delete confirmation)
├── pages/           one folder per page (login, products, users, setting, notFound)
├── redux/           store and slices (settings, auth, users)
├── routes/          route list and the protected route
├── shared/          reusable parts (modal, table, pagination, search, form field, form layout, theme)
├── storage/         reading and writing localStorage (token, settings)
├── types/           interfaces; types/Enums holds the enums
├── utils/
│   ├── api/         axios instance and the ApiError class
│   ├── constants/   shared constants
│   └── services/    API calls and small helper functions
└── validations/     Yup schemas
```

Simple rules I followed:

- **Pages** get the data and decide what to show.
- **Components and shared parts** only receive data (props) and show it.
- **Services** know the API addresses and know nothing about React.
- Colors, spacing and radius always come from the **theme**, never written directly.
- Fixed texts are never written in the JSX. They come from the dictionary.

Differences from the suggested structure in the brief:

- Folder names are lowercase.
- Reusable parts are in `shared/`.

## How the main ideas work

### Login and token

1. The login page uses Formik and Yup to check the form.
2. It dispatches a Redux async action (`createAsyncThunk`) that calls the login service.
3. On success the token is saved in the Redux state. A small `store.subscribe` also
   writes it to `localStorage`, so a refresh does not log the user out.
4. `ProtectedRoute` reads the state and only shows the pages when there is a token.

### Axios interceptors

All requests go through one Axios instance (`src/utils/api/axiosInstance.ts`).

- **Request interceptor:** adds `Authorization: Bearer <token>` when a token exists.
- **Response interceptor:** turns every Axios error into one type, `ApiError`. If a
  request other than login returns 401, the token is removed and the user goes to
  `/login`.

### Redux

Redux Toolkit keeps the global state:

- `settings`: theme and language (saved in `localStorage`)
- `auth`: token, status and the last login error
- `users`: the users list and its loading status
- `products`: the products list and its loading status (add and delete update it)

Typed hooks `useAppDispatch` and `useAppSelector` are used everywhere. Local things
(search text, page number, open modals, form values) stay in `useState` or Formik.



### Languages and theme

The dictionary has two files. The Persian file is typed from the English one, so a
missing key is a TypeScript error. The page direction and the `lang` attribute follow
the language. Prices and numbers are formatted with `Intl.NumberFormat`.
Product titles and descriptions come from the API in English only and are shown as they are.

## FakeStoreAPI limits and my decisions

| Limit | What I did |
|---|---|
| POST and DELETE are not saved on the server | After a successful call, the change is applied to the list in memory. It comes back after a refresh |
| POST always returns the same `id` | A new local id (`highest id + 1`) is used, so list keys stay unique |
| No real pagination parameters | The lists are fetched once and cut into pages in the browser |
| Prices are in US dollars | Shown in dollars, with the correct format for each language |
| It does not check the token on other endpoints | The 401 handling in the interceptor is written for a real backend |
| The user form sends a password | The password is only sent to the API. It is never stored in the state or shown |

## Assumptions

## Time Spent

-Day 1 : 6 hours.
-Day 2 : 11 hours .
-Day 3 :4 hours.

## Screenshots


| ![Adimin FA](docs/admin-fa-light.png) | ![Admin EN](docs/admin-en-light.png) | ![Admin FA](docs/admin-fa-dark.png)|  ![Admin add](docs/add-product.png) |
 ![Admin view](docs/product-details.png) | ![Admin login](docs/login-page.png) | ![Admin setting](docs/setting-page.png) |
 ![Admin notFound](docs/404-page.png)
