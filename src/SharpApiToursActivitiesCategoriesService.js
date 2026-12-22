const { SharpApiCoreService } = require('@sharpapi/sharpapi-node-core');
const { name, version } = require('../package.json');

const SUNSET_DATE = '2027-06-16';
let deprecationWarned = false;

function warnDeprecated() {
  if (deprecationWarned) return;
  deprecationWarned = true;
  console.warn(`[${name}] This SharpAPI endpoint is deprecated and stops working on ${SUNSET_DATE}.`);
}

/**
 * Service for generating tours and activities product categories using SharpAPI.com
 */
class SharpApiToursActivitiesCategoriesService extends SharpApiCoreService {
  /**
   * Creates a new SharpApiToursActivitiesCategoriesService instance
   * @param {string} apiKey - Your SharpAPI API key
   * @param {string} [apiBaseUrl='https://sharpapi.com/api/v1'] - API base URL
   */
  constructor(apiKey, apiBaseUrl = 'https://sharpapi.com/api/v1') {
    super(apiKey, apiBaseUrl, `${name}/${version}`);
  }

  /**
   * Generates a list of suitable categories for the Tours & Activities product
   * with relevance weights as float value (1.0-10.0) where 10 equals 100%, the highest relevance score.
   * Provide the product name and its parameters to get the best category matches possible.
   * Comes in handy with populating product catalogue data and bulk product processing.
   *
   * @param {string} productName
   * @param {string|null} city
   * @param {string|null} country
   * @param {string|null} language
   * @param {number|null} maxQuantity
   * @param {string|null} voiceTone
   * @param {string|null} context
   * @returns {Promise<string>} - The status URL.
   * @deprecated The endpoint stops working on 2027-06-16.
   */
  async toursAndActivitiesProductCategories(productName, city = null, country = null, language = null, maxQuantity = null, voiceTone = null, context = null) {
    warnDeprecated();
    const data = { content: productName };
    if (city) data.city = city;
    if (country) data.country = country;
    if (language) data.language = language;
    if (maxQuantity) data.max_quantity = maxQuantity;
    if (voiceTone) data.voice_tone = voiceTone;
    if (context) data.context = context;

    const response = await this.makeRequest('POST', '/tth/ta_product_categories', data);
    return this.parseStatusUrl(response);
  }
}

module.exports = { SharpApiToursActivitiesCategoriesService };