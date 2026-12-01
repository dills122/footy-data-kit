// Each tuple records row count, first club, first-club points, last club and play-off winner.
// In the void 2020–21 regional competitions, first place carried no promotion.
export const standings = {
  2005: {
    national: [22, 'Accrington Stanley', 91, 'Altrincham', 'Hereford United'],
    north: [22, 'Northwich Victoria', 92, 'Hednesford Town', 'Stafford Rangers'],
    south: [22, 'Weymouth', 90, 'Maidenhead United', 'St Albans City'],
  },
  2006: {
    national: [24, 'Dagenham & Redbridge', 95, 'St Albans City', 'Morecambe'],
    north: [22, 'Droylsden', 78, 'Lancaster City', 'Farsley Celtic'],
    south: [22, 'Histon', 94, 'Bedford Town', 'Salisbury City'],
  },
  2007: {
    national: [24, 'Aldershot Town', 101, 'Droylsden', 'Exeter City'],
    north: [22, 'Kettering Town', 97, 'Leigh RMI', 'Barrow'],
    south: [22, 'Lewes', 89, 'Sutton United', 'Eastbourne Borough'],
  },
  2008: {
    national: [24, 'Burton Albion', 88, 'Lewes', 'Torquay United'],
    north: [22, 'Tamworth', 85, 'Hucknall Town', 'Gateshead'],
    south: [22, 'AFC Wimbledon', 88, 'Fisher Athletic', 'Hayes & Yeading United'],
  },
  2009: {
    national: [24, 'Stevenage Borough', 99, 'Chester City', 'Oxford United'],
    north: [22, 'Southport', 86, 'Farsley Celtic', 'Fleetwood Town'],
    south: [22, 'Newport County', 103, 'Weymouth', 'Bath City'],
  },
  2010: {
    national: [24, 'Crawley Town', 105, 'Histon', 'AFC Wimbledon'],
    north: [22, 'Alfreton Town', 92, 'Ilkeston Town', 'AFC Telford United'],
    south: [22, 'Braintree Town', 89, 'St Albans City', 'Ebbsfleet United'],
  },
  2011: {
    national: [24, 'Fleetwood Town', 103, 'Kettering Town', 'York City'],
    north: [22, 'Hyde', 90, 'Eastwood Town', 'Nuneaton Town'],
    south: [22, 'Woking', 97, 'Thurrock', 'Dartford'],
  },
  2012: {
    national: [24, 'Mansfield Town', 95, 'AFC Telford United', 'Newport County'],
    north: [22, 'Chester', 107, 'Hinckley United', 'FC Halifax Town'],
    south: [22, 'Welling United', 86, 'Truro City', 'Salisbury City'],
  },
  2013: {
    national: [24, 'Luton Town', 101, 'Hyde', 'Cambridge United'],
    north: [22, 'AFC Telford United', 85, 'Workington', 'Altrincham'],
    south: [22, 'Eastleigh', 86, 'Dorchester Town', 'Dover Athletic'],
  },
  2014: {
    national: [24, 'Barnet', 92, 'Nuneaton Town', 'Bristol Rovers'],
    north: [22, 'Barrow', 87, 'Hyde', 'Guiseley'],
    south: [21, 'Bromley', 77, 'Staines Town', 'Boreham Wood'],
  },
  2015: {
    national: [24, 'Cheltenham Town', 101, 'Welling United', 'Grimsby Town'],
    north: [22, 'Solihull Moors', 85, 'Corby Town', 'North Ferriby United'],
    south: [22, 'Sutton United', 90, 'Basingstoke Town', 'Maidstone United'],
  },
  2016: {
    national: [24, 'Lincoln City', 99, 'North Ferriby United', 'Forest Green Rovers'],
    north: [22, 'AFC Fylde', 88, 'Altrincham', 'FC Halifax Town'],
    south: [22, 'Maidenhead United', 98, 'Margate', 'Ebbsfleet United'],
  },
  2017: {
    national: [24, 'Macclesfield Town', 92, 'Guiseley', 'Tranmere Rovers'],
    north: [22, 'Salford City', 91, 'North Ferriby United', 'Harrogate Town'],
    south: [22, 'Havant & Waterlooville', 86, 'Bognor Regis Town', 'Braintree Town'],
  },
  2018: {
    national: [24, 'Leyton Orient', 89, 'Maidstone United', 'Salford City'],
    north: [22, 'Stockport County', 82, 'Nuneaton Borough', 'Chorley'],
    south: [22, 'Torquay United', 88, 'Weston-super-Mare', 'Woking'],
  },
  2019: {
    national: [24, 'Barrow', 70, 'Chorley', 'Harrogate Town'],
    north: [22, "King's Lynn Town", 64, 'Bradford (Park Avenue)', 'Altrincham'],
    south: [22, 'Wealdstone', 70, 'Hungerford Town', 'Weymouth'],
  },
  2020: {
    national: [24, 'Sutton United', 84, 'Macclesfield Town', 'Hartlepool United'],
    north: [22, 'Gloucester City', 35, 'Blyth Spartans', null],
    south: [21, 'Dorking Wanderers', 39, 'Welling United', null],
  },
  2021: {
    national: [23, 'Stockport County', 94, 'Dover Athletic', 'Grimsby Town'],
    north: [22, 'Gateshead', 94, 'Guiseley', 'York City'],
    south: [21, 'Maidstone United', 87, 'Billericay Town', 'Dorking Wanderers'],
  },
  2022: {
    national: [24, 'Wrexham', 111, 'Maidstone United', 'Notts County'],
    north: [24, 'AFC Fylde', 95, 'AFC Telford United', 'Kidderminster Harriers'],
    south: [24, 'Ebbsfleet United', 103, 'Hungerford Town', 'Oxford City'],
  },
  2023: {
    national: [24, 'Chesterfield', 98, 'Oxford City', 'Bromley'],
    north: [24, 'Tamworth', 96, "Bishop's Stortford", 'Boston United'],
    south: [24, 'Yeovil Town', 95, 'Dover Athletic', 'Braintree Town'],
  },
  2024: {
    national: [24, 'Barnet', 102, 'Ebbsfleet United', 'Oldham Athletic'],
    north: [24, 'Brackley Town', 92, 'Farsley Celtic', 'Scunthorpe United'],
    south: [24, 'Truro City', 89, 'Aveley', 'Boreham Wood'],
  },
};
