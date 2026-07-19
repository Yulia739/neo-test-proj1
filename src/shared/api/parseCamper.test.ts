import { describe, expect, it } from 'vitest';
import { parseCamper, parseCampers } from './parseCamper';

describe('parseCamper', () => {
  it('maps a well-formed API camper to the domain model', () => {
    const camper = parseCamper({
      id: '1',
      name: ' Dream Van ',
      price: 100,
      rating: 4.5,
      location: 'Kyiv, Ukraine',
      description: 'A great camper',
      form: 'panelTruck',
      length: '5.4m',
      width: '2m',
      height: '2.6m',
      tank: '65l',
      consumption: '12l/100km',
      transmission: 'automatic',
      engine: 'diesel',
      AC: true,
      bathroom: true,
      kitchen: false,
      TV: false,
      radio: true,
      refrigerator: true,
      microwave: false,
      gas: true,
      water: true,
      gallery: [
        { thumb: 'https://x.test/t.jpg', original: 'https://x.test/o.jpg' },
      ],
      reviews: [
        { reviewer_name: 'Alice', reviewer_rating: 5, comment: 'Great!' },
      ],
    });

    expect(camper.id).toBe('1');
    expect(camper.name).toBe('Dream Van');
    expect(camper.price).toBe(100);
    expect(camper.rating).toBe(4.5);
    expect(camper.adults).toBe(2); // panelTruck -> 'panel' match
    expect(camper.gallery).toEqual(['https://x.test/o.jpg']);
    expect(camper.reviews).toEqual([
      { reviewer_name: 'Alice', reviewer_rating: 5, comment: 'Great!' },
    ]);

    // Existing feature mappings/quirks, preserved as-is
    expect(camper.features.beds).toBe(1);
    expect(camper.features.CD).toBe(0);
    expect(camper.features.shower).toBe(1); // mirrors bathroom
    expect(camper.features.toilet).toBe(1); // mirrors bathroom
    expect(camper.features.freezer).toBe(1); // mirrors refrigerator
    expect(camper.features.hob).toBe(0); // mirrors kitchen (false)
    expect(camper.features.airConditioner).toBe(1);
  });

  it('falls back to regex extraction for legacy stringified gallery/review entries', () => {
    const camper = parseCamper({
      id: '2',
      name: 'Legacy Camper',
      price: 80,
      gallery: [
        '@{thumb=https://x.test/t.jpg; original=https://x.test/o2.jpg; extra=1}',
      ],
      reviews: ['@{reviewer_name=Bob; reviewer_rating=4; comment=Nice trip}'],
    });

    expect(camper.gallery).toEqual(['https://x.test/o2.jpg']);
    expect(camper.reviews).toEqual([
      { reviewer_name: 'Bob', reviewer_rating: 4, comment: 'Nice trip' },
    ]);
  });

  it('computes rating from reviews when the API omits it', () => {
    const camper = parseCamper({
      id: '3',
      name: 'No Rating Camper',
      price: 50,
      reviews: [
        { reviewer_name: 'A', reviewer_rating: 4, comment: '' },
        { reviewer_name: 'B', reviewer_rating: 5, comment: '' },
      ],
    });

    expect(camper.rating).toBe(4.5);
  });

  it('defaults missing optional fields to empty strings/arrays', () => {
    const camper = parseCamper({ id: '4', name: 'Bare', price: 0 });

    expect(camper.location).toBe('');
    expect(camper.description).toBe('');
    expect(camper.gallery).toEqual([]);
    expect(camper.reviews).toEqual([]);
    expect(camper.rating).toBe(0);
    expect(camper.adults).toBe(4); // default form mapping
  });

  it('parseCampers maps over a list', () => {
    const campers = parseCampers([
      { id: '1', name: 'A', price: 10 },
      { id: '2', name: 'B', price: 20 },
    ]);

    expect(campers).toHaveLength(2);
    expect(campers.map((c) => c.id)).toEqual(['1', '2']);
  });
});
