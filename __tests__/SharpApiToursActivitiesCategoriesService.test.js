const { version } = require('../package.json');

const statusUrl = 'https://sharpapi.com/api/v1/tth/ta_product_categories/job/status/abc';

function freshService() {
  let SharpApiToursActivitiesCategoriesService;
  jest.isolateModules(() => {
    ({ SharpApiToursActivitiesCategoriesService } = require('../src'));
  });
  const service = new SharpApiToursActivitiesCategoriesService('test-api-key');
  const makeRequest = jest.spyOn(service, 'makeRequest').mockResolvedValue({ data: { status_url: statusUrl } });
  return { service, makeRequest };
}

describe('SharpApiToursActivitiesCategoriesService', () => {
  let warn;

  beforeEach(() => {
    warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
  });

  afterEach(() => {
    warn.mockRestore();
  });

  test('posts the product name to /tth/ta_product_categories and returns the status URL', async () => {
    const { service, makeRequest } = freshService();

    const result = await service.toursAndActivitiesProductCategories('Guided mountain hiking tour');

    expect(makeRequest).toHaveBeenCalledWith('POST', '/tth/ta_product_categories', { content: 'Guided mountain hiking tour' });
    expect(result).toBe(statusUrl);
  });

  test('sends the optional city, country, language, max quantity, voice tone and context', async () => {
    const { service, makeRequest } = freshService();

    await service.toursAndActivitiesProductCategories(
      'Guided mountain hiking tour', 'Zakopane', 'Poland', 'English', 5, 'neutral', 'Outdoor, Adventure',
    );

    expect(makeRequest).toHaveBeenCalledWith('POST', '/tth/ta_product_categories', {
      content: 'Guided mountain hiking tour',
      city: 'Zakopane',
      country: 'Poland',
      language: 'English',
      max_quantity: 5,
      voice_tone: 'neutral',
      context: 'Outdoor, Adventure',
    });
  });

  test('warns once that the endpoint stops working on 2027-06-16', async () => {
    const { service } = freshService();

    await service.toursAndActivitiesProductCategories('Guided mountain hiking tour');
    await service.toursAndActivitiesProductCategories('Guided mountain hiking tour');

    expect(warn).toHaveBeenCalledTimes(1);
    expect(warn.mock.calls[0][0]).toContain('2027-06-16');
  });

  test('sends the package version in the User-Agent', () => {
    const { service } = freshService();

    expect(service.userAgent).toBe(`@sharpapi/sharpapi-node-tours-activities-categories/${version}`);
  });
});
