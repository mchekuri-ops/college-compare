const express = require('express');
const bodyParser = require('body-parser');
const supabaseClient = require('@supabase/supabase-js');
const { isValidStateAbbreviation } = require('usa-state-validator');
const dotenv = require('dotenv');

const app = express();
const port = 3000;
dotenv.config();

app.use(bodyParser.json());
app.use(express.static(__dirname + '/public'));

// Initialize Supabase Client
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = supabaseClient.createClient(supabaseUrl, supabaseKey);

app.get('/', (req, res) => {
  res.sendFile('public/Home.html', { root: __dirname });
});

app.get('/colleges', async (req, res) => {
  console.log('Attempting to get all Colleges');

  const { data, error } = await supabase.from('college').select();

  if (error) {
    console.log(`Error: ${JSON.stringify(error)}`);
    res.statusCode = 500;
    res.json({
      message: 'An error occurred when attempting to retrieve your data',
    });
  } else {
    console.log(`Received Data: ${JSON.stringify(data)}`);
    res.json(data);
  }
});

app.post('/college', async (req, res) => {
  console.log('Attempting to add College');
  console.log(`Request: ${JSON.stringify(req.body)}`);

  const name = req.body.name;
  const state = req.body.state;
  const cost = req.body.cost;
  const gradRate = req.body.gradRate;
  const earnings = req.body.earnings;

  if (!isValidStateAbbreviation(state)) {
    console.log(`State: ${state} is Invalid`);
    res.statusCode = 400;
    res.json({
      message: `${state} is not a valid 2 Letter Abbreviation for a state`,
    });
    return;
  }

  const { data, error } = await supabase
    .from('college')
    .insert([
      {
        college_name: name,
        college_state: state,
        college_cost: cost,
        college_grad_rate: gradRate,
        college_earnings: earnings,
      },
    ])
    .select();

  if (error) {
    console.log(`Error: ${JSON.stringify(error)}`);
    res.statusCode = 500;
    res.json({
      message: 'An error occurred when attempting to save your data',
    });
  } else {
    console.log(`Saved Data: ${JSON.stringify(data)}`);
    res.json(data);
  }
});
app.get('/search/:name', async (req, res) => {
  console.log(`Searching for: ${req.params.name}`);

  const name = encodeURIComponent(req.params.name);
  const fields =
    'id,school.name,school.state,latest.cost.avg_net_price.overall,latest.completion.completion_rate_4yr_150nt,latest.earnings.10_yrs_after_entry.median';
  const url = `https://api.data.gov/ed/collegescorecard/v1/schools?api_key=${process.env.COLLEGE_API_KEY}&school.name=${name}&fields=${fields}&per_page=10`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    const colleges = data.results.map((college) => ({
      name: college['school.name'],
      state: college['school.state'],
      cost: college['latest.cost.avg_net_price.overall'],
      gradRate: college['latest.completion.completion_rate_4yr_150nt'],
      earnings: college['latest.earnings.10_yrs_after_entry.median'],
    }));

    res.json(colleges);
  } catch (error) {
    console.log(`Error: ${error}`);
    res.statusCode = 500;
    res.json({
      message: 'An error occurred when attempting to search colleges',
    });
  }
});
app.listen(port, () => {
  console.log(`App is available on port: ${port}`);
});
