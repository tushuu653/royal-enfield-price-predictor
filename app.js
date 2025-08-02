const root = document.getElementById('root');

const locations = [
  "Palghar", "Mumbai", "Delhi", "Bangalore", "Chennai",
  "Hyderabad", "Ahmedabad", "Kolkata", "Pune", "Jaipur"
];

const models = {
  "Classic 350": 195000,
  "Bullet 350": 190000,
  "Hunter 350": 175000,
  "Meteor 350": 205000,
  "Super Meteor 650": 358000,
  "Interceptor 650": 303000,
  "Himalayan 450": 269000,
  "Shotgun 650": 346000
};

const locationFactors = {
  "Palghar": 1.00,
  "Mumbai": 1.01,
  "Delhi": 1.02,
  "Bangalore": 1.03,
  "Chennai": 1.04,
  "Hyderabad": 1.05,
  "Ahmedabad": 1.06,
  "Kolkata": 1.07,
  "Pune": 1.08,
  "Jaipur": 1.09
};

function predictPrice(model, location) {
  return models[model] * locationFactors[location];
}

function renderApp() {
  const container = document.createElement("div");
  container.className = "container";

  const title = document.createElement("h2");
  title.textContent = "Royal Enfield Price Predictor";
  container.appendChild(title);

  const locationSelect = document.createElement("select");
  locations.forEach(loc => {
    const opt = document.createElement("option");
    opt.value = opt.textContent = loc;
    locationSelect.appendChild(opt);
  });

  const modelSelect = document.createElement("select");
  Object.keys(models).forEach(mod => {
    const opt = document.createElement("option");
    opt.value = opt.textContent = mod;
    modelSelect.appendChild(opt);
  });

  const button = document.createElement("button");
  button.textContent = "Predict Price";

  const result = document.createElement("div");
  result.className = "result";

  button.onclick = () => {
    const loc = locationSelect.value;
    const mod = modelSelect.value;
    const price = predictPrice(mod, loc);
    result.textContent = `Estimated On-Road Price in ${loc}: ₹ ${price.toLocaleString()}`;
  };

  container.appendChild(document.createTextNode("Select Location:"));
  container.appendChild(document.createElement("br"));
  container.appendChild(locationSelect);
  container.appendChild(document.createElement("br"));
  container.appendChild(document.createTextNode("Select Bike Model:"));
  container.appendChild(document.createElement("br"));
  container.appendChild(modelSelect);
  container.appendChild(button);
  container.appendChild(result);

  root.appendChild(container);
}

renderApp();
