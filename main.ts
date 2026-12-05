const fs = require('fs');
const line = 'Indonesia: taste Yogyakarta\'s gudeg, young jackfruit slow-cooked in coconut milk and palm sugar';
fs.writeFileSync('/output/entry.txt', line);