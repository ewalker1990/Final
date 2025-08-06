export default async function handler(req, res) {
  const { year, make, model } = req.query;
  try {
    const response = await fetch(`https://www.carsxe.com/api/v1/vehicle-market-value?key=YOUR_API_KEY&year=${year}&make=${make}&model=${model}`);
    const data = await response.json();
    res.status(200).json(data);
  } catch {
    res.status(500).json({ error: 'CarsXE API error.' });
  }
}
