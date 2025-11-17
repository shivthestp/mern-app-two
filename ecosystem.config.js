module.exports = {
  apps: [
    {
      name: "mern-app-two", // PM2 list में दिखने वाला नाम
      script: "./backend/server.js", // Express सर्वर की वास्तविक पाथ
      watch: false, // Production में वाचिंग बंद रखें
      instances: "max", // CPU कोर की अधिकतम संख्या का उपयोग करें (लोड बैलेंसिंग)
      exec_mode: "cluster", // क्लस्टर मोड में चलाएँ
      env: {
        NODE_ENV: "development",
        PORT: 5000,
      },
      env_production: {
        NODE_ENV: "production",
        PORT: 5000,
      }
    }
  ]
};