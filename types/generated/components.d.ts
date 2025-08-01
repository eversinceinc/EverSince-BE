import type { Schema, Struct } from '@strapi/strapi';

export interface TypeFixedPricing extends Struct.ComponentSchema {
  collectionName: 'components_type_fixed_pricings';
  info: {
    displayName: 'Fixed Price';
  };
  attributes: {
    price: Schema.Attribute.BigInteger;
    quantity: Schema.Attribute.Integer;
  };
}

export interface TypeSweepstakesPricing extends Struct.ComponentSchema {
  collectionName: 'components_type_sweepstakes_pricings';
  info: {
    displayName: 'Sweepstakes';
  };
  attributes: {
    endDate: Schema.Attribute.DateTime;
    free_entry: Schema.Attribute.Relation<
      'oneToOne',
      'api::free-entry.free-entry'
    >;
    priceDescription1: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'20 entries'>;
    priceDescription2: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'50 entries'>;
    priceDescription3: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'200 entries'>;
    priceDescription4: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'400 entries'>;
    priceOption1: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<10>;
    priceOption2: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<25>;
    priceOption3: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<50>;
    priceOption4: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<100>;
    startDate: Schema.Attribute.DateTime;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'type.fixed-pricing': TypeFixedPricing;
      'type.sweepstakes-pricing': TypeSweepstakesPricing;
    }
  }
}
