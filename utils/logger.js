const log = (type, message) => {
  const timestamp = new Date().toLocaleTimeString('pl-PL');
  const colors = {
    info: '\x1b[36m',
    success: '\x1b[32m',
    error: '\x1b[31m',
    warning: '\x1b[33m',
    reset: '\x1b[0m',
  };

  const color = colors[type] || colors.info;
  console.log(`${color}[${timestamp}] ${type.toUpperCase()}: ${message}${colors.reset}`);
};

module.exports = { log };
