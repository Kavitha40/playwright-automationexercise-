module.exports = {
  default: {
    paths: ["features/**/*.feature"],
    requireModule: ["ts-node/register"],
    require: ["./stepdefinitions/*.ts"],
    format: ["html:reports/report.html"],
    worldParameters: {
      env: process.env.ENV || "dev"
    }
  }
};
