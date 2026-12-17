# College Compare

By Manasa Chekuri and Siva Gotike

## Description

College Compare helps students compare colleges in one place. Users can search for a college, see its yearly cost, graduation rate, and earnings, and save it to a chart. The data comes from the U.S. Department of Education's College Scorecard.

Live site: https://college-compare-fawn.vercel.app/  

## Target Browsers

College Compare is made for current desktop versions of Chrome, Safari, Firefox, and Edge. It also opens in mobile browsers on iOS and Android, but it is designed for desktop.

## Developer Manual

[Go to the Developer Manual](#developer-manual-1)

---

# Developer Manual

This manual is for future developers who will work on College Compare.

## Technologies

- Node.js and Express for the server
- Supabase for the database
- College Scorecard API for college data
- Chart.js for the chart and Swiper for the slider
- Vercel for deployment

## How to Install

1. Install [Node.js](https://nodejs.org/).
2. Clone this repository and open the folder.
3. Run `npm install`.
4. Create a Supabase project and run this in the SQL Editor:

```sql
create table college (
  id serial primary key,
  college_name text,
  college_state text,
  college_cost int,
  college_grad_rate float,
  college_earnings int
);
```

5. Get a free College Scorecard key at https://api.data.gov/signup/.
6. Create a `.env` file in the main folder. Do not upload this file to GitHub.

```
SUPABASE_URL=your_supabase_url
SUPABASE_KEY=your_supabase_secret_key
COLLEGE_API_KEY=your_college_scorecard_key
```

## How to Run

1. Run `npm start`.
2. Open http://localhost:3000.

To deploy, import the repository into Vercel and add the three values from `.env` as environment variables.

## How to Run Tests

There are no automated tests yet. To test by hand, search for a college, save it, and check that it shows up in the chart and on the Home page.

## API Endpoints

| Method | Endpoint | What it does |
|---|---|---|
| GET | `/colleges` | Gets all saved colleges from the database |
| POST | `/college` | Saves a college to the database |
| GET | `/search/:name` | Searches College Scorecard and returns up to 10 colleges |

Example body for `POST /college`:

```json
{
  "name": "University of Maryland-College Park(UMD)",
  "state": "MD",
  "cost": 14296,
  "gradRate": 0.8837,
  "earnings": 89228
}
```

## Known Bugs

- The same college can be saved more than once.
- Saved colleges are shared by everyone who uses the site.
- Some colleges show N/A because College Scorecard does not have that data.
- Search only shows the first 10 results.

## Future Development

- Stop duplicate colleges from being saved
- Let users remove saved colleges
- Add user accounts so each person has their own list
- Add filters for state and cost
- Add automated tests
